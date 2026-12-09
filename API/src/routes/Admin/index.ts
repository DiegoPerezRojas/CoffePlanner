import Router_Admin_Order from "./Orders.js";
import Router_Admin_Product from "./Products.js";
import Router_Admin_Report from "./Reports.js";
import Router_Admin_Setting from "./Settings.js";
import Router_Admin_User from "./Users.js";

export default function Router_Admin(app: MyFastifyInstance): void {

    app.register(Router_Admin_Order)
    app.register(Router_Admin_Product)
    app.register(Router_Admin_Report)
    app.register(Router_Admin_Setting)
    app.register(Router_Admin_User)
}
