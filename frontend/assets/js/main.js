import { initRouter } from "./controller/router.js";
import { navigationbar } from "./view/nav.js";
import { dyn } from "./view/dyn.js";
import { plakaterSide } from "./view/plakater.js";
import { footer } from "./view/components/footer.js";

const app = document.getElementById("app")
init()

function init(){
    navigationbar(app);
    dyn(app)
    footer(app)
    initRouter();
}



