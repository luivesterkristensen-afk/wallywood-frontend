import { initRouter } from "./controller/router.js";
import { navigationbar } from "./view/nav.js";
import { dyn } from "./view/dyn.js";
import { plakaterSide } from "./view/plakater.js";

const app = document.getElementById("app")
navigationbar(app);
dyn(app)
initRouter();


