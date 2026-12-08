import { initRouter } from "./controller/router.js";
import { navigationbar } from "./view/nav.js";
import { nav } from "./view/nav.js";
navigationbar(document.querySelector("#site-header"));
initRouter();

nav()
