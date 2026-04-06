const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let cw = canvas.width;
let ch = canvas.height;

let requestId;
let stopped = false;
let previousT = 0;
let textAlpha = 0;
let startTime = 0;

window.addEventListener("resize", function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    cw = canvas.width;
    ch = canvas.height;
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, cw, ch);
});

// ----------- DIBUJO DE LA ANIMACIÓN -----------

function Draw() {
    if (stopped) return;

    if (startTime === 0) {
        startTime = Date.now();
        // Borrado maestro de inicio
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, cw, ch);
    }

    let elapsed = Date.now() - startTime;
    // EXTENDIDO A 5 SEGUNDOS (5000 ms): 
    // Esto asegura que el tejido viaje mucho más despacio, dándole esa "calma" y "fluidez natural" extrema.
    const timeProgress = Math.min(1, elapsed / 5000); 
    const easeProgress = Math.sin(timeProgress * Math.PI / 2);
    
    // Geometría completa de la "Enredadera" - cierra perfecto en 4*PI
    const currentT = easeProgress * (Math.PI * 4); 

    // Fase 1: Desenvolvimiento Orgánico 
    // Mantenemos el tamaño fijo y dejamos que la línea "crezca" o se trace naturalmente sola sin forzar escalas.
    if (timeProgress < 1) {
        if (currentT > previousT) {
            ctx.save();
            ctx.translate(cw / 2, ch / 2);

            // Resplandor Magenta exacto de tu imagen
            ctx.strokeStyle = "rgba(238, 50, 255, 0.6)"; 
            ctx.shadowBlur = 5; 
            ctx.shadowColor = "#ff2be8"; 
            ctx.lineWidth = 0.8; 
            ctx.globalCompositeOperation = "lighter";

            const petals = 32; 
            const sizeX = Math.min(cw, ch) * 0.42; // TAMAÑO CONSTANTE. La armonía fluye trazándose.

            for (let p = 0; p < petals; p++) {
                ctx.save();
                ctx.rotate((Math.PI * 2) * p / petals);
                ctx.beginPath();
                
                // Cortamos el tramo en pasos cortos para fluidez máxima
                let deltaT = currentT - previousT;
                let steps = Math.ceil(deltaT / 0.015); 
                if (steps < 1) steps = 1;
                
                for (let i = 0; i <= steps; i++) {
                    let t = previousT + (i / steps) * deltaT;
                    
                    let r1 = sizeX * 0.85 * Math.sin(t * 0.5);
                    let x1 = r1 * Math.sin(t * 1.5) + sizeX * 0.15 * Math.sin(t * 5.5);
                    let y1 = r1 * Math.cos(t * 2.5) + sizeX * 0.15 * Math.cos(t * 5.5); 
                    
                    if (i === 0) ctx.moveTo(x1, y1);
                    else ctx.lineTo(x1, y1); 
                }
                ctx.stroke(); 
                ctx.restore();
            }
            ctx.restore();
            previousT = currentT;
        }
    } 
    // Fase 2: Finalización Pura y Aparecimiento de Textos
    // Una vez llega a los 3s exactos, la figura ya trazó la curva completa y se detiene el trazo.
    else {
        // Renderizamos una imagen global sin barridos para un text-fade perfecto
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, cw, ch);
        
        ctx.save();
        ctx.translate(cw / 2, ch / 2);

        ctx.strokeStyle = "rgba(238, 50, 255, 0.6)"; 
        ctx.shadowBlur = 5; 
        ctx.shadowColor = "#ff2be8"; 
        ctx.lineWidth = 0.8; 
        ctx.globalCompositeOperation = "lighter";

        const petals = 32; 
        const sizeX = Math.min(cw, ch) * 0.42;

        for (let p = 0; p < petals; p++) {
            ctx.save();
            ctx.rotate((Math.PI * 2) * p / petals);
            ctx.beginPath();
            
            let steps = 200; // Calidad estática final
            for (let i = 0; i <= steps; i++) {
                let t = (i / steps) * (Math.PI * 4);
                let r1 = sizeX * 0.85 * Math.sin(t * 0.5);
                let x1 = r1 * Math.sin(t * 1.5) + sizeX * 0.15 * Math.sin(t * 5.5);
                let y1 = r1 * Math.cos(t * 2.5) + sizeX * 0.15 * Math.cos(t * 5.5); 
                if (i === 0) ctx.moveTo(x1, y1);
                else ctx.lineTo(x1, y1); 
            }
            ctx.stroke(); 
            ctx.restore();
        }
        ctx.restore();

        // Fade in Texts
        if (textAlpha < 1) textAlpha += 0.02;

        ctx.save();
        ctx.globalCompositeOperation = "source-over";
        ctx.textAlign = "right";
        ctx.shadowBlur = 18; 
        ctx.shadowColor = "#ff2ae2"; 
        
        ctx.fillStyle = `rgba(255, 180, 245, ${textAlpha})`;
        ctx.font = "italic 32px 'Segoe UI', Arial, sans-serif";
        ctx.textBaseline = "top";
        ctx.fillText("con mucho cariño ❤️", cw - 40, 40);
        
        ctx.fillStyle = `rgba(255, 245, 255, ${textAlpha})`;
        ctx.font = "bold 44px 'Segoe UI', Arial, sans-serif";
        ctx.textBaseline = "bottom";
        ctx.fillText("MUG", cw - 40, ch - 40);
        
        ctx.restore();

        // ARMONÍA DEFINITIVA: Cuando el texto brilla por completo, apagamos el motor.
        // 0 uso de procesador. Inmortalizado en el fondo a la perfección.
        if (textAlpha >= 1) return; 
    }

    requestId = window.requestAnimationFrame(Draw);
}

// ----------- INICIAR ANIMACIÓN -----------

function start() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, cw, ch);
    startTime = 0;
    previousT = 0;
    textAlpha = 0;
    requestId = window.requestAnimationFrame(Draw);
    stopped = false;
}

// ----------- DETENER ANIMACIÓN -----------

function stopAnim() {
    if (requestId) {
        window.cancelAnimationFrame(requestId);
    }
    stopped = true;
}

// ----------- CUANDO CARGA LA PÁGINA -----------

window.addEventListener("load", function () {
    start();
}, false);

// ----------- LIMPIAR Y REINICIAR -----------

function cleanSlate() {
    ctx.clearRect(0, 0, cw, ch);
    stopped = true;
    previousT = 0;
    textAlpha = 0;
    startTime = 0;
    start();
    window.setTimeout(function () {
        stopAnim();
    }, 30000);
}