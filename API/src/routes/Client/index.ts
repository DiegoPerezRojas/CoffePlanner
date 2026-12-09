import Router_Client_Order from "./Orders.js";
import Router_Cliente_Product from "./Products.js";
import Router_Client_User from "./User.js";

export default function Router_Client(app: MyFastifyInstance): void {
    app.register(Router_Client_Order)
    app.register(Router_Cliente_Product)
    app.register(Router_Client_User)
}
