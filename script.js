const pullString = document.getElementById("pullString");
const loginCard = document.querySelector(".login-card");
const lampGlow = document.querySelector(".lamp-glow");
const backgroundGlow = document.querySelector(".background-glow");

let lampOn = true;
let currentTheme = -1;

/* =========================
   THEMES
========================= */

const themes = [

{
primary:"#b100ff",
secondary:"#ff00ff",
glow:"#d100ff",
bg1:"#3d005f",
bg2:"#170022",
bg3:"#08000d"
},

{
primary:"#ff2b45",
secondary:"#ff7a7a",
glow:"#ff4d4d",
bg1:"#5e0000",
bg2:"#1f0000",
bg3:"#080000"
},

{
primary:"#00d26a",
secondary:"#6dffb0",
glow:"#00ff88",
bg1:"#004d26",
bg2:"#001f10",
bg3:"#000d06"
},

{
primary:"#ffcc00",
secondary:"#fff27a",
glow:"#ffd500",
bg1:"#665400",
bg2:"#241d00",
bg3:"#0a0800"
},

{
primary:"#00a2ff",
secondary:"#77d0ff",
glow:"#00bfff",
bg1:"#00365c",
bg2:"#001523",
bg3:"#00070d"
},

{
primary:"#ff3ea5",
secondary:"#ff9ccd",
glow:"#ff5db8",
bg1:"#5c0034",
bg2:"#230013",
bg3:"#0d0008"
}

];

/* =========================
   CHANGE THEME
========================= */

function changeTheme(){

    currentTheme++;

    if(currentTheme >= themes.length){
        currentTheme = 0;
    }

    const t = themes[currentTheme];

    const root = document.documentElement;

    root.style.setProperty("--primary", t.primary);
    root.style.setProperty("--secondary", t.secondary);
    root.style.setProperty("--glow", t.glow);

    root.style.setProperty("--bg1", t.bg1);
    root.style.setProperty("--bg2", t.bg2);
    root.style.setProperty("--bg3", t.bg3);

    lampGlow.style.background =
    `radial-gradient(
        circle,
        ${t.secondary},
        transparent 75%
    )`;

    backgroundGlow.style.background =
    t.secondary;
}

/* =========================
   LAMP SWITCH
========================= */

pullString.addEventListener("click", () => {

    /* chain animation */
    pullString.animate([
        {
            transform:"translateX(-50%)"
        },
        {
            transform:"translateX(-50%) translateY(25px)"
        },
        {
            transform:"translateX(-50%)"
        }
    ],{
        duration:300
    });

    lampOn = !lampOn;

    /* LIGHT ON */
    if(lampOn){

        changeTheme();

        lampGlow.style.opacity = ".15";

        backgroundGlow.style.opacity = ".06";

        loginCard.classList.remove(
        "login-hidden"
        );

        document.body.style.filter =
        "brightness(1)";
    }

    /* LIGHT OFF */
    else{

        lampGlow.style.opacity = "0";

        backgroundGlow.style.opacity = "0";

        loginCard.classList.add(
        "login-hidden"
        );

        document.body.style.filter =
        "brightness(.08)";

        document.documentElement.style
        .setProperty("--bg1","#080808");

        document.documentElement.style
        .setProperty("--bg2","#040404");

        document.documentElement.style
        .setProperty("--bg3","#000000");
    }
});

/* =========================
   PASSWORD TOGGLE
========================= */

function togglePassword(){

    const password =
    document.getElementById("password");

    if(password.type === "password"){
        password.type = "text";
    }
    else{
        password.type = "password";
    }
}

/* =========================
   LOGIN BUTTON
========================= */

document
.getElementById("loginForm")
.addEventListener("submit", (e)=>{

    e.preventDefault();

    alert("Login clicked!");
});

/* =========================
   LOAD FIRST THEME
========================= */

changeTheme();