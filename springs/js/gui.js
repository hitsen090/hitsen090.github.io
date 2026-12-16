let SETTINGS = {};
SETTINGS.grid = true;
SETTINGS.timenow = 0;
SETTINGS.mode = "charge";
let listeners = [
    /*
        sel: selector for input
        event: will set the event that the listener gets triggered by. `change` by default
        type: will set a default `callback`, decide if `preprocess` gets used and decide exact `def` behavior
        var: linked variable in `SETTINGS`
        def: default value of the input
        defVar: default value of the linked variable
        callback: if no type is specified, this is the body of the listener
        preprocess: only for sliders, self-explanatory
    */
    {sel: "#slider_charge", event: "input", type: "", var: "placedCharge", def: "0.602", defVar: 2, callback: e=>{
        SETTINGS.placedCharge = (10**parseFloat(e.target.value)) / 2;
        updateJSI18N();
    }},
    {sel: "#slider_speedx", event: "input", type: "", var: "speedx", def: "0", defVar: 0.0, callback: e=>{
        SETTINGS.speedx = parseFloat(e.target.value);
        updateJSI18N();
    }},
    //{sel: "#slider_speedx", type: "slider", var: "speedx", def: "0", defVar: 0.0, preprocess: v => parseFloat(v), callback: e=>{updateJSI18N()}},
    {sel: "#slider_speedy", event: "input", type: "", var: "speedy", def: "0", defVar: 0.0, callback: e=>{
        SETTINGS.speedy = parseFloat(e.target.value);
        updateJSI18N();
    }},
    {sel: "#slider_mass", event: "input", type: "", var: "mass", def: "1", defVar: 1.0, callback: e=>{
        SETTINGS.mass = parseFloat(e.target.value);
        updateJSI18N();
        render(false,0,0);
    }},
    {sel: "#slider_damping", event: "input", type: "", var: "damping", def: "0", defVar: 0.0, callback: e=>{
        SETTINGS.damping = parseFloat(e.target.value);
        updateJSI18N();
        render(false,0,0);
    }},
    {sel: "#slider_path", event: "input", type: "", var: "pathlength", def: "100", defVar: 100, callback: e=>{
        let beg = SETTINGS.pathlength;
        SETTINGS.pathlength = parseInt(e.target.value);
        if (SETTINGS.pathlength > beg){
            catastroph = true;
            begi = beg;
        }
        updateJSI18N();
        render(false,0,0);
    }},
    {sel: "#check_magnetic", type: "checkbox", var: "MAGNETIC", def: false, defVar: false},
    {sel: "#check_magnetic", type: "checkbox", var: "MAGNETIC", def: false, defVar: false},
    {sel: "#voltage_mode", type: "checkbox", var: "voltageInftyMode", def: false, defVar: false},
    {sel: "#angle_mode", type: "checkbox", var: "angleDistanceMode", def: false, defVar: false},
    {sel: "#powerlinetool_arrows", type: "checkbox", var: "powerlineToolArrows", def: true, defVar: true},
    {sel: "#check_equipot", type: "checkbox", var: "drawEquipotential", def: false, defVar: false},
    {sel: "#slider_k", event: "input", type: "", var: "feder", def: "1.00", defVar: 1.0, callback: e=>{
        SETTINGS.feder = parseFloat(e.target.value);
        updateJSI18N();
    }},
    {sel: "#slider_l", event: "input", type: "", var: "lengt", def: "100.00", defVar: 100.0, callback: e=>{
        SETTINGS.lengt = parseFloat(e.target.value);
        updateJSI18N();
    }},
    {sel: "#slider_timebase", event: "input", type: "", var: "timebase", def: "0.01", defVar: 0.01, callback: e=>{
        SETTINGS.timebase = parseFloat(e.target.value);
        updateJSI18N();
        render(false,0,0);
    }},
    {sel: "#check_E", type: "checkbox", var: "drawArrows", def: false, defVar: false},
    {sel: "#slider_second", event: "input", type: "", var: "secondto", def: "1.00", defVar: 1.0, callback: e=>{
        SETTINGS.secondto = parseFloat(e.target.value);
        updateJSI18N();
        render(false,0,0);
    }},
    {sel: "#slider_E_d", type: "slider", var: "arrowsOpacity", def: "1", defVar: 1, preprocess: v => parseFloat(v)},
    {sel: "#slider_E_t", type: "slider", var: "arrowsThickness", def: "2", defVar: 2, preprocess: v => parseInt(v)},
    {sel: "#check_E_head", type: "checkbox", var: "drawArrowHeads", def: true, defVar: true},
    {sel: "#check_powerline", type: "checkbox", var: "drawField", def: true, defVar: true},
    {sel: "#slider_powerline", type: "slider", var: "fieldDensity", def: "4", defVar: 4, preprocess: v => parseInt(v)},
    {sel: "#slider_powerline2", type: "slider", var: "tech", def: "1", defVar: 1, preprocess: v => parseInt(v)},
    {sel: "#slider_powerline_d", type: "slider", var: "fieldOpacity", def: "1", defVar: 1, preprocess: v => parseFloat(v)},
    {sel: "#slider_powerline_t", type: "slider", var: "fieldThickness", def: "2", defVar: 2, preprocess: v => parseInt(v)},
    {sel: "#slider_powerline_q", type: "slider", var: "fieldQuality", def: "0.5", defVar: 0.5, preprocess: v => parseFloat(v)},
    {sel: "#check_bg", type: "checkbox", var: "drawBg", def: true, defVar: true},
    {sel: "#color_equipot", type: "color", var: "colorsEquipotential", def: "#ffffff", defVar: [255, 255, 255]},
    {sel: "#color_powerline", type: "color", var: "colorsField", def: "#00ff00", defVar: [0, 255, 0]},
    {sel: "#color_E", type: "color", var: "colorsArrows", def: "#ff00ff", defVar: [255, 0, 255]},
    {sel: "#color_bg_def", type: "color", var: "colorBgDefault", def: "#ffffff", defVar: [255, 255, 255]},
    {sel: "#color_springs", type: "color", var: "colorSprings", def: "#ff0000", defVar: [255, 0, 0]},
    {sel: "#color_mass", type: "color", var: "colorMass", def: "#000000", defVar: [0, 0, 0]},
    {sel: "#color_neg", type: "color", var: "colorBgNeg", def: "#0000ff", defVar: [0, 0, 255]},
    {sel: "#color_grid", type: "color", var: "colorGrid", def: "#0000ff", defVar: [0, 0, 255]},
    {sel: "#color_outline", type: "color", var: "colorOutline", def: "#ffffff", defVar: [255, 255, 255]},
    {sel: "#color_path", type: "color", var: "colorPath", def: "#00ff00", defVar: [0, 255, 0]},
    {sel: "#check_anim", type: "checkbox", var: "animatedMode", def: false, defVar: false},
    {sel: "#check_grid", type: "checkbox", var: "grid", def: false, defVar: false}
];

SETTINGS.colorTool = [0, 0, 0];

// set default callbacks per type
for (let i of listeners) {
    let callback = () => {};
    switch (i.type) {
    case "checkbox":
        callback = () => {
            SETTINGS[i.var] = $(i.sel).is(":checked");
            render(false, 0, 0);
        };
        break;
    case "slider":
        callback = e => {
            SETTINGS[i.var] = i.preprocess(e.target.value);
            render(false, 0, 0);
        };
        break;
    case "color":
        callback = e => {
            SETTINGS[i.var] = hexToArr(e.target.value);
            render(false, 0, 0);
        };
        break;
    default:
        callback = i.callback;
    }
    SETTINGS[i.var] = i.defVar;
    $(i.sel).on(i.event || "change", callback);
}

SETTINGS.mode = "charge";
let toolCoords = [];
$("#tools > input").on('change', e => {
    let prevMode = SETTINGS.mode;
    SETTINGS.mode = $('input[name="toolsgroup"]:checked').val();
    if (prevMode != SETTINGS.mode) {
        switch (SETTINGS.mode) {
        case "charge":
            toolCoords = [];
            break;
        case "voltage":
            if (window.innerWidth > 480) toolCoords = [
                { x: window.innerWidth/3, y: window.innerHeight/2 - 50 },
                { x: window.innerWidth*2/3, y: window.innerHeight/2 + 50 }
            ];
            else toolCoords = [
                { x: window.innerWidth/3, y: window.innerHeight/3 - 50 },
                { x: window.innerWidth*2/3, y: window.innerHeight/3 + 50 }
            ];
            break;
        case "grid":
            if (SETTINGS.grid == false) SETTINGS.grid = true;
            else SETTINGS.grid = false;
        case "angle":
            if (window.innerWidth > 480) toolCoords = [
                { x: window.innerWidth/3, y: window.innerHeight/2 - 50 },
                { x: window.innerWidth*2/3 - 50, y: window.innerHeight/2 },
                { x: window.innerWidth/3, y: window.innerHeight/2 + 50 }
            ];
            else toolCoords = [
                { x: window.innerWidth/3, y: window.innerHeight/3 - 50 },
                { x: window.innerWidth*2/3 - 50, y: window.innerHeight/3 },
                { x: window.innerWidth/3, y: window.innerHeight/3 + 50 }
            ];
            break;
        case "equipline":
            if (window.innerWidth > 480) toolCoords = [
                { x: window.innerWidth/2 - 50, y: window.innerHeight/2 - 50 }
            ];
            else toolCoords = [
                { x: window.innerWidth/2 - 50, y: window.innerHeight/3  - 50 }
            ];
            break;
        case "powerline":
            if (window.innerWidth > 480) toolCoords = [
                { x: window.innerWidth/2 - 50, y: window.innerHeight/2  - 50 }
            ];
            else toolCoords = [
                { x: window.innerWidth/2 - 50, y: window.innerHeight/3  - 50}
            ];
            break;
        }
        $('.holds').hide();
        $(`#hold_` + SETTINGS.mode).show();
    }
});

$("#val_speedx").on('blur', e => {
    let text = $("#val_speedx").text();
    let val = SETTINGS.placedCharge;
    try {
        val = Math.max(Math.min(parseFloat(text), 500), 0.5);
    } catch (e) {}
    if(!isNaN(text)) SETTINGS.placedCharge = val;
    $("#val_speedx").html(SETTINGS.placedCharge.toFixed(2));
    $("#slider_speedx").val(Math.log10(2*SETTINGS.placedCharge));
});

$("#btn_clear").on('click', e => {
    let message = SETTINGS.MAGNETIC ? I18N[LANG].clear_msgM : I18N[LANG].clear_msg;
    if (confirm(message)) {
        // delete charges
        charges = [];
        for (let i = 0; i < 29; i++){
            $("#btn_spring"+i).prop("hidden", true);
        }
        render(false, 0, 0);
    }
});

$("#btn_reset").on('click', e => {
    if (confirm(I18N[LANG].reset_msg)) {
        // reset all settings to default values
        for (let i of listeners) {
            SETTINGS[i.var] = i.defVar;
            if (i.type == "checkbox") {
                $(i.sel).prop("checked", i.def);
            } else {
                $(i.sel).val(i.def);
            }
        }
        springs = Array.from({ length: 29 }, () => Array(4).fill(0));
        for (let i = 0; i < 29; i++){
            $("#btn_spring"+i).prop("hidden", true);
        }
        render(true,canvas.width/2,canvas.height/2);
    }
});

$("#btn_add").on('click', e => {
    for (let i = 0; i < 29; i++){
        if (springs[i][2] == 0){
            springs[i] = [parseInt($("#text_springx").val()), parseInt($("#text_springy").val()), SETTINGS.feder, SETTINGS.lengt];
            $("#btn_spring"+i).prop("hidden", false);
        //    $("#btn_spring"+String(i)).text(String(springs[i][0]) + " " + I18N[LANG].lengthunit + " " + String(springs[i][1]) " " + I18N[LANG].lengthunit  + " " + SETTINGS.feder + " " + I18N[LANG].springunit + " " + SETTINGS.lengt + " " + I18N[LANG].lengthunit);
            $("#btn_spring"+i).text(springs[i][0] + I18N[LANG].lengthunit + " " + springs[i][1] + I18N[LANG].lengthunit + " " + SETTINGS.feder  + I18N[LANG].springunit + " " + SETTINGS.lengt  + I18N[LANG].lengthunit);
            break;
        }
    }
    render(false,0,0);
});

/*$("#btn_spring0").on('click', e => {
    $("#btn_spring0").prop("hidden", true);
    $("#text_springx").val(springs[0][0]);
    $("#text_springy").val(springs[0][1]);
    SETTINGS.feder = springs[0][2];
    SETTINGS.lengt = springs[0][3];
    springs[0] = [0,0,0,0];
});

$("#btn_spring1").on('click', e => {
    $("#btn_spring1").prop("hidden", true);
    $("#text_springx").val(springs[1][0]);
    $("#text_springy").val(springs[1][1]);
    SETTINGS.feder = springs[1][2];
    SETTINGS.lengt = springs[1][3];
    springs[1] = [0,0,0,0];
});*/

$(document).on('click', '[id^="btn_spring"]', function(e) {
    const i = parseInt(this.id.replace("btn_spring", ""));

    $(this).prop("hidden", true);

    $("#text_springx").val(springs[i][0]);
    $("#text_springy").val(springs[i][1]);

    SETTINGS.feder = springs[i][2];
    SETTINGS.lengt = springs[i][3];

    springs[i] = [0, 0, 0, 0];
    updateJSI18N();
    render(false,0,0);
});


$('#check_magnetic').on('change', e => {
    let magnetic = $('#check_magnetic').is(":checked");
    if (magnetic) {
        $('.m-hidden').show();
        switchLanguage(LANG, false);
    } else {
        $('.m-hidden').hide();
        switchLanguage(LANG, true);
    }
});

function updateJSI18N() {
    $('#progress').html(SETTINGS.timenow.toFixed(5));
    // update Coulomb units
    $("#val_charge").html(SETTINGS.placedCharge.toFixed(2));
    $("#val_speedx").html(SETTINGS.speedx.toFixed(2));
    $("#val_speedy").html(SETTINGS.speedy.toFixed(2));
    $("#val_mass").html(SETTINGS.mass.toFixed(2));
    $("#val_damping").html(SETTINGS.damping.toFixed(2));
    $("#val_path").html(SETTINGS.pathlength);
    $("#val_k").html(SETTINGS.feder.toFixed(2));
    $("#slider_k").val(SETTINGS.feder.toFixed(2));
    $("#val_l").html(SETTINGS.lengt.toFixed(2));
    $("#slider_l").val(SETTINGS.lengt.toFixed(2));
    $("#val_timebase").html(SETTINGS.timebase.toFixed(2));
    $("#val_second").html(SETTINGS.secondto.toFixed(2));
}

let draggingIndex = -1;
let draggingOffset = { x: 0, y: 0 }; // distance from center of charge to mouse pointer when dragging
let draggingCoords = { x: -100, y: -100 };
let dragType = "charge";

function clickOrStartDrag(e) {
    if (draggingIndex != -1) return;
    let mousePos = {
        x: e.clientX - canvasGUI.offsetTop,
        y: e.clientY - canvasGUI.offsetLeft
    };
    let chargeDragged = false;
    let chargeIndex = -1;
    if (e._interaction.pointerType != "touch") {
        // if using a mouse, find the first intersecting charge/circle
        if (SETTINGS.mode == "charge") for (let i = 0; i < springs.length; i++) {
            if ((mousePos.x - springs[i][0])**2 + (mousePos.y - springs[i][1])**2 <= (10)**2) {
                chargeIndex = i;
                dragType = "charge";
                break;
            }
        }
        for (let i = 0; i < toolCoords.length; i++) {
            if ((mousePos.x - toolCoords[i].x)**2 + (mousePos.y - toolCoords[i].y)**2 <= 25) {
                chargeIndex = i;
                dragType = "tool";
                break;
            }
        }
    } else {
       // alert(e.dt);
        // on touchscreen, use voronoi shaped areas for easier aiming (find closest charge to tap up to 20 px away)
        let minDistanceSq = 1e10;
        if (SETTINGS.mode == "charge") for (let i = 0; i < springs.length; i++) {
            let distanceSq = (mousePos.x - springs[i][0])**2 + (mousePos.y - springs[i][1])**2;
            if (distanceSq < minDistanceSq) {
                minDistanceSq = distanceSq;
                dragType = "charge";
                chargeIndex = i;
            }
        }
        for (let i = 0; i < toolCoords.length; i++) {
            let distanceSq = (mousePos.x - toolCoords[i].x)**2 + (mousePos.y - toolCoords[i].y)**2;
            if (distanceSq < minDistanceSq) {
                minDistanceSq = distanceSq;
                dragType = "tool";
                chargeIndex = i;
            }
        }
        if (minDistanceSq > 400) chargeIndex = -1;
    }
    try{
    // if we are actually dragging something:
    if (chargeIndex > -1) {
        if (e.button == 0) {
            // charge dragged
            if (dragType == "charge") {
                draggingOffset = {
                    x: mousePos.x - springs[chargeIndex][0],
                    y: mousePos.y - springs[chargeIndex][1]
                };
                draggingIndex = chargeIndex;
                // field line priority hack - lines for first charge det drawn first
                // any dragged charge gets deprioritised by readding it to the end of the array
               /* let charge = springs[chargeIndex];
                charges.remove(chargeIndex);
                charges.push(charge);
                draggingIndex = charges.length - 1;*/
            }
            else {
                draggingOffset = {
                    x: mousePos.x - toolCoords[chargeIndex].x,
                    y: mousePos.y - toolCoords[chargeIndex].y
                };
                draggingIndex = chargeIndex;
            }
            chargeDragged = true;
        } else if (e.button == 2) {
            if (dragType == "charge") {
                // charge deleted
                springs[chargeIndex] = [0,0,0,0];
                chargeDragged = true;
                $("#btn_spring"+chargeIndex).text(springs[chargeIndex][0] + " " + springs[chargeIndex][1] + " " + SETTINGS.feder + " " + SETTINGS.lengt);
                $("#btn_spring"+chargeIndex).prop("hidden", true); 
                render(false, 0, 0);
            }
        }
    }
    if (SETTINGS.mode == "charge") if (!chargeDragged) {
        // if it's not being dragged, it's placed
        if (e.button == 0 || e.button == 2) {
            
          /*  charges.sort((a, b) => Math.abs(b.q) - Math.abs(a.q));
            charges.push({ x: mousePos.x, y: mousePos.y, q: SETTINGS.placedCharge * 1e-6 * (e.button == 0 ? 1 : -1) });*/
            if ((e.dt < 100 && e._interaction.pointerType == "touch") || (e._interaction.pointerType != "touch" && e.button == 0)){
                begi = 0; 
                catastroph = true;
                render(true, mousePos.x, mousePos.y);
            }else{
                for (let i = 0; i < springs.length; i++){
                    if (springs[i][2] == 0){
                        springs[i] = [mousePos.x, mousePos.y, SETTINGS.feder, SETTINGS.lengt];
                        $("#btn_spring"+i).prop("hidden", false);
                         $("#btn_spring"+i).text(springs[i][0] + I18N[LANG].lengthunit + " " + springs[i][1] + I18N[LANG].lengthunit + " " + SETTINGS.feder  + I18N[LANG].springunit + " " + SETTINGS.lengt  + I18N[LANG].lengthunit);
                        render(false, 0, 0);
                        break;
                    }
                }
            }
        }
    }
    updateCursor(e);
    }catch(e){alert(e);alert(8512);}
}


interact.pointerMoveTolerance(5);
interact(canvasGUI)
    .draggable({
        listeners: {
            start(e) {
                clickOrStartDrag(e);
            },
            move(e) {
                let mousePos = {
                    x: e.clientX - canvasGUI.offsetTop,
                    y: e.clientY - canvasGUI.offsetLeft
                };
                // drag either ghost charge or actual charge depending on mode
                if (draggingIndex != -1) {
                    draggingCoords.x = mousePos.x - draggingOffset.x;
                    draggingCoords.y = mousePos.y - draggingOffset.y;
                    if (dragType == "charge") {
                        if (SETTINGS.animatedMode || true) {
                            springs[draggingIndex][0] = draggingCoords.x;
                            springs[draggingIndex][1] = draggingCoords.y;
                 //           if (!isRendering) render();
                            render(false, 0, 0);
                        }
                    } else {
                        toolCoords[draggingIndex].x = draggingCoords.x;
                        toolCoords[draggingIndex].y = draggingCoords.y;
                    }

                }
            },
            end(e) {
                // if we release without dragging, exit
                if (draggingIndex == -1){ return;}
                // if we did drag, but actually didn't (this was some edge case i think)
                // then also basically exit and reset everything to normal
                if (draggingCoords.x == -100) {
                    draggingIndex = -1;
                } else {
                    // if we did drag something then put it there and reset
                    if (dragType == "charge") {
                        springs[draggingIndex][0] = draggingCoords.x;
                        springs[draggingIndex][1] = draggingCoords.y;
                        $("#btn_spring"+draggingIndex).text(String(springs[draggingIndex][0]) + " " + String(springs[draggingIndex][1]) + " " + springs[draggingIndex][2] + " " + springs[draggingIndex][3]);
                    } else {
                        toolCoords[draggingIndex].x = draggingCoords.x;
                        toolCoords[draggingIndex].y = draggingCoords.y;
                    }
                    draggingCoords = {x: -100, y: -100};
                    draggingIndex = -1;
                    render(false,0,0);
                    //if (dragType == "charge") render().then(() => {render()});
                }
                updateCursor(e);
            }
        }
    })
    .on('tap', e => {
        if (e.dt > 500) return; // https://github.com/taye/interact.js/issues/964
        clickOrStartDrag(e);
        // when tapping on a charge, reset everything because otherwise the charge will be dragged
        draggingCoords = {x: -100, y: -100};
        draggingIndex = -1;
    })
    .on('hold', e => {
        // do hold behavior only on touchscreen
        if (e._interaction.pointerType != "mouse") {
            e.button = 2;
            clickOrStartDrag(e);
            // same here as above
            draggingCoords = {x: -100, y: -100};
            draggingIndex = -1;
        }
    })
    .styleCursor(false);

$(canvasGUI).on('mousemove', updateCursor)

function updateCursor(e) {
    // hand when mousing over, clenched hand when dragging, crosshair otherwise
    let mousePos = {
        x: e.clientX - canvasGUI.offsetTop,
        y: e.clientY - canvasGUI.offsetLeft
    };
    let onFlag = false;
    if (SETTINGS.mode == "charge") for (let i = 0; i < springs.length; i++) {
        if ((mousePos.x - springs[i][0])**2 + (mousePos.y - springs[i][1])**2 <= 100) {
            onFlag = true;
            break;
        }
    }
    else for (let i = 0; i < toolCoords.length; i++) {
        if ((mousePos.x - toolCoords[i].x)**2 + (mousePos.y - toolCoords[i].y)**2 <= 25) {
            onFlag = true;
            break;
        }
    }
    canvasGUI.style.cursor = draggingIndex == -1 ? (onFlag ? "grab" : "crosshair") : "grabbing";
}

let sharedPotentialBuffer;
let sharedBgBuffer
let setCanvasSize = () => {
    var bounds = canvas.getBoundingClientRect();
    canvas.setAttribute("width", bounds.width);
    canvas.width = bounds.width;
    canvas.setAttribute("height", bounds.height);
    canvas.height = bounds.height;
    canvasGUI.setAttribute("width", bounds.width);
    canvasGUI.width = bounds.width;
    canvasGUI.setAttribute("height", bounds.height);
    canvasGUI.height = bounds.height;

    const potsWidth = canvas.width + 10;
    const potsHeight = canvas.height + 10;
    //sharedPotentialBuffer = new SharedArrayBuffer(Float64Array.BYTES_PER_ELEMENT * potsWidth * potsHeight);
    //sharedBgBuffer = new SharedArrayBuffer(Uint8ClampedArray.BYTES_PER_ELEMENT * canvas.width * canvas.height * 4);

   // animateWithoutRequest();
 //   render(true, 0, 0);
}
$(window).on("resize", debounce(() => {
    setCanvasSize();
    animateWithoutRequest();
    render(false, 0, 0);
}));

$("#collapse").on("click", () => {
    $("#controls").hide();
    $("#uncollapse").show();
});
$("#uncollapse").on("click", () => {
    $("#controls").show();
    $("#uncollapse").hide();
});


function setRealVh() {
  document.documentElement.style.setProperty('--real-vh', `${window.innerHeight}px`);
}
setRealVh();
window.addEventListener('resize', setRealVh);
