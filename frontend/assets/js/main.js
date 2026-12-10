import { initRouter } from "./controller/router.js";
import { navigationbar } from "./view/nav.js";
import { dyn } from "./view/dyn.js";
import { plakaterSide } from "./view/plakater.js";
import { footer } from "./view/footer.js";

const app = document.getElementById("app")
<<<<<<< HEAD
navigationbar(app);
dyn(app)
initRouter()
=======
init()

function init(){
    navigationbar(app);
    dyn(app)
    footer(app)
    initRouter();
}

>>>>>>> 8f688aa917ac4c46d7a47b3618def209f3022375


