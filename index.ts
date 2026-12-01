type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}

interface OrderCalculation {
  subtotal: number;
  delivery: number;
  urgency: number;
  total: number;
}

const DELIVERY_COST: Record<DeliveryMethod, number> = {
  pickup: 0,
  courier: 300,
};

const URGENCY_COST = 500;

function calculateOrder(order: Order): OrderCalculation {
  const subtotal = order.price * order.quantity;
  const delivery = DELIVERY_COST[order.delivery];
  const urgency = order.urgent ? URGENCY_COST : 0;
  const total = subtotal + delivery + urgency;
  return { subtotal, delivery, urgency, total };
}

function validateOrder(order: Order): string | null {
  if (order.name.trim() === "") {
    return "название не должно быть пустым";
  }
  if (!Number.isFinite(order.price) || order.price < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }
  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }
  return null;
}

function printOrder(order: Order): void {
  const error = validateOrder(order);
  if (error !== null) {
    console.log(`Ошибка заказа «${order.name}»: ${error}`);
    return;
  }
  const result = calculateOrder(order);
  console.log(
    `${order.name} | подытог: ${result.subtotal} | доставка: ${result.delivery} | срочность: ${result.urgency} | итого: ${result.total}`,
  );
}

const orders: Order[] = [
  { name: "Набор стикеров", price: 250, quantity: 4, delivery: "pickup", urgent: false },
  { name: "Футболка", price: 1200, quantity: 2, delivery: "courier", urgent: true },
  { name: "Значок", price: 150, quantity: 0, delivery: "pickup", urgent: false },
  { name: "Плакат", price: -100, quantity: 1, delivery: "courier", urgent: false },
];

for (const order of orders) {
  printOrder(order);
}
