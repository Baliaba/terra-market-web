import {
  makeClientProfile,
  makeDelivery,
  makeFarmerProfile,
  makeListing,
  makeOrder,
  makePayment,
  makeTransporterProfile,
  makeVehicle,
} from "./factories";

export const fixtures = {
  farmer: makeFarmerProfile({ displayName: "Ferme Ndiaye" }),
  listingTomates: makeListing({ title: "Tomates cerises", category: "vegetables" }),
  client: makeClientProfile({ displayName: "Restaurant Le Soleil", type: "COMPANY" }),
  transporter: makeTransporterProfile({ displayName: "TransExpress" }),
  vehicle: makeVehicle({ type: "pickup", plateNumber: "DK-1234-AB" }),
};

export const sampleOrderFlow = (() => {
  const order = makeOrder();
  const delivery = makeDelivery({ orderId: order.id });
  const payment = makePayment({ orderId: order.id });
  return { order, delivery, payment };
})();


