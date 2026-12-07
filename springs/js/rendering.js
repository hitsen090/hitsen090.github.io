let isRendering = false;
let lastRenderTime = 0;
let runningFPS = 30;

// multithreading
const numWorkers = Math.min(10, navigator.hardwareConcurrency || 4);
let workerCode = `
  let x = 0;
  let y = 0;
  let xspeed = 0;
  let yspeed = 0;
  let mass = 0;
  let timebase = 0;
  let secondto = 0;
  let changed = 0;
  let positionx = 0;
  let positiony = 0;
  let speedx = 0;
  let speedy = 0;
  let springs = 0;
  let st = 0;
  onmessage = function(e) {
          try{
          ({
          mass,
          timebase,
          secondto,
          changed,
          positionx,
          positiony,
          speedx,
          speedy,
          springs,
          } = e.data);
          if (st == 0){
            calcul();
          }
          st = 1;
          if (changed){
              x = positionx;
              y = positiony;
              xspeed = speedx;
              yspeed = speedy;
          }
          }catch(e){postMessage([e]);}
  };
  let delay = 10;
  function calcul(){
       if ((st == 1)&&(secondto !=0)){
       let d = new Date();
       let starttime = d.getTime();
       let forcex = 0;
       let forcey = 0;
       try{
       for (let i = 0; i < springs.length; i++){
           let distan = Math.sqrt((x-springs[i][0])**2 + (y - springs[i][1])**2);
           if (distan === 0){continue;}
           let force = springs[i][2]*(distan-springs[i][3]);
           forcex -= force * (x-springs[i][0]) / distan;
           forcey -= force * (y-springs[i][1]) / distan;
       }
       xspeed += forcex * timebase/mass;
       yspeed += forcey * timebase/mass;
       x += xspeed * timebase;
       y += yspeed * timebase;
       postMessage([x,y]);
       let dd = new Date();
       let endtime = dd.getTime();
       if (endtime-starttime > timebase/secondto){
           delay = 0;
       }else{
           delay = timebase/secondto *1000 - endtime + starttime;
       }
       }catch(e){postMessage([e]);}
       }
       setTimeout(calcul, delay);
  }
`;
const workerURL = URL.createObjectURL(new Blob([workerCode], { type: "application/javascript" }));
let workers = [];
let path = Array.from({ length: 1001 }, () => Array(2).fill(0));;
let counter = 0;
let catastroph = false;
let begi = 0;
for (let i = 0; i < 1; i++) workers.push(new Worker(workerURL));

async function render(changed, positionx, positiony) {
    workers[0].postMessage({
        mass: SETTINGS.mass,
        timebase: SETTINGS.timebase,
        secondto: SETTINGS.secondto,
        changed: changed,
        positionx: positionx,
        positiony: positiony,
        speedx: SETTINGS.speedx,
        speedy: SETTINGS.speedy,
        springs: springs
    });
}

workers[0].onmessage = (e) => {
    SETTINGS.timenow += SETTINGS.timebase;
    updateJSI18N();
    let canvasWidth = canvas.width;
    let canvasHeight = canvas.height;
    path[counter] = [e.data[0], e.data[1]];
    if (catastroph){
        catastroph = false;
        for (let i = begi; i < SETTINGS.pathlength+2; i++){
            path[i] = [0,0];
        }
    }
    counter++;
    if (counter > SETTINGS.pathlength){
        counter = 0;
    }
   // if (SETTINGS.timenow <0.05){alert(e.data[0]);}
    try{
    ctxGUI.fillStyle = colorToRGBA(SETTINGS.colorBgDefault);
    ctxGUI.fillRect(0, 0, canvasWidth, canvasHeight); 
        
    ctxGUI.beginPath();
    ctxGUI.lineWidth = 2;
    ctxGUI.strokeStyle = colorToRGBA(SETTINGS.colorPath);
    ctxGUI.moveTo(e.data[0], e.data[1]);
  //  console.log(SETTINGS.pathlength + 10000);
    for (let i = counter - 1; i != counter; i--){
 //       console.log(String(stopper) + " " + i);
        if (i < 0){i = SETTINGS.pathlength+1; continue;}
        if (!((path[i][0] == 0)&&(path[i][1] == 0))){
            ctxGUI.lineTo(path[i][0], path[i][1]);
        }
    }
    ctxGUI.stroke();
        
    ctxGUI.beginPath();  
    ctxGUI.strokeStyle = colorToRGBA(SETTINGS.colorMass);
    ctxGUI.arc(e.data[0], e.data[1], 10, 0, 2 * Math.PI);
    ctxGUI.fillStyle = colorToRGBA(SETTINGS.colorMass);
    ctxGUI.fill();
    if (SETTINGS.grid){
        ctxGUI.beginPath();
        ctxGUI.lineWidth = 1;
        ctxGUI.strokeStyle = colorToRGBA(SETTINGS.colorGrid, 0.3);
        for (let i = 0; 10*i<canvasHeight; i++){
            ctxGUI.moveTo(0, 10*i);
            ctxGUI.lineTo(canvasWidth, 10*i);
        }
        for (let i = 0; 10*i<canvasWidth; i++){
            ctxGUI.moveTo(10*i, 0);
            ctxGUI.lineTo(10*i, canvasHeight);
        }
        ctxGUI.stroke();
        ctxGUI.beginPath();
        ctxGUI.lineWidth = 1;
        ctxGUI.strokeStyle = colorToRGBA(SETTINGS.colorGrid);
        for (let i = 0; 100*i<canvasHeight; i++){
            ctxGUI.moveTo(0, 100*i);
            ctxGUI.lineTo(canvasWidth, 100*i);
        }
        for (let i = 0; 100*i<canvasWidth; i++){
            ctxGUI.moveTo(100*i, 0);
            ctxGUI.lineTo(100*i, canvasHeight);
        }
    }
    ctxGUI.stroke();
    ctxGUI.beginPath();
    ctxGUI.lineWidth = 2;
    ctxGUI.strokeStyle = colorToRGBA(SETTINGS.colorSprings);
    for (let i = 0; i < springs.length; i++){
        if (springs[i][2] != 0){
            ctxGUI.moveTo(e.data[0], e.data[1]);
            ctxGUI.lineTo(springs[i][0], springs[i][1]);
        }
    }

    ctxGUI.stroke();
    //alert(e.data[0]);
    }catch(e){alert(e);}

};
/*
function animate() {
  if (!isRendering) animateWithoutRequest();
  requestAnimationFrame(animate);
}*/

