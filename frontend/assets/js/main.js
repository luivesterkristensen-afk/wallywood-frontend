import { initRouter } from "./controller/router.js";
import { navigationbar } from "./view/nav.js";
const app = document.getElementById("app")
navigationbar(app);
initRouter();

