export class ScratchCard {
    constructor(selector) {

        this.container = document.querySelector(selector);

        if (!this.container) {
            console.warn("No se encontró el contenedor ScratchCard");
            return;
        }

        this.overlay = this.container.querySelector("#rasparOverlay");

        if (!this.overlay) {
            console.warn("No se encontró la capa para raspar");
            return;
        }

        this.raspando = false;
        this.ultimoPunto = null;
        this.framePendiente = false;

        this.inicializar();
    }

    inicializar() {

        // Canvas en memoria: NO se agrega al DOM, solo sirve como máscara
        this.canvas = document.createElement("canvas");
        this.ctx = this.canvas.getContext("2d", { willReadFrequently: true });

        // Preparar el overlay para usar la máscara
        this.overlay.style.touchAction = "none";
        this.overlay.style.maskRepeat = "no-repeat";
        this.overlay.style.maskSize = "100% 100%";
        this.overlay.style.webkitMaskRepeat = "no-repeat";
        this.overlay.style.webkitMaskSize = "100% 100%";

        this.redimensionar();
        this.dibujarSuperficie();

        // Los eventos van en el overlay, porque el canvas no está en el DOM

        // Eventos hover

        // Compu: iniciar pasando el cursor
        this.overlay.addEventListener("pointerenter", (e) => {
            if (e.pointerType === "mouse") {
                this.iniciarRaspado(e);
            }
        });

        // Cel: iniciar al tocar la tarjeta
        this.overlay.addEventListener("pointerdown", (e) => {
            if (e.pointerType !== "mouse") {
                e.preventDefault();
                this.iniciarRaspado(e, true);
            }
        });

        // Mover el cursor o deslizar el dedo
        this.overlay.addEventListener("pointermove", (e) => {
            if (e.pointerType === "mouse") {
                this.raspar(e);
            }
        });

        // Cancelar si se interrumpe el gesto
        this.overlay.addEventListener("pointercancel", () => {
            this.finalizarRaspado();
        });

        // Cpmptu: terminar al salir con el cursor
        this.overlay.addEventListener("pointerleave", () => {
            this.finalizarRaspado();
        });

        window.addEventListener("resize", () => {
            this.redimensionar();
            this.dibujarSuperficie();
        });
    }

    redimensionar() {
        const ancho = this.overlay.clientWidth;
        const alto = this.overlay.clientHeight;

        // Escala 1 a propósito: la máscara no necesita alta densidad
        // y así toDataURL es mucho más liviano
        this.canvas.width = ancho;
        this.canvas.height = alto;
    }

    dibujarSuperficie() {
        const ancho = this.canvas.width;
        const alto = this.canvas.height;
        const ctx = this.ctx;

        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, ancho, alto);

        ctx.fillStyle = "#000";
        ctx.beginPath();
        ctx.roundRect(0, 0, ancho, alto, 24);
        ctx.fill();

        this.actualizarMascara();
    }

    actualizarMascara() {

        const url = `url(${this.canvas.toDataURL("image/png")})`;
        this.overlay.style.maskImage = url;
        this.overlay.style.webkitMaskImage = url;

    }

    iniciarRaspado(e, capturar = false) {

        // Capturar el movimiento del dedo durante el raspado
        if (capturar && this.overlay.setPointerCapture) {
            this.overlay.setPointerCapture(e.pointerId);
        }

        this.raspando = true;
        this.ultimoPunto = null;
        this.raspar(e);

    }

    raspar(e) {

        if (!this.raspando) return;

        const rect = this.overlay.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const ctx = this.ctx;
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();

        if (this.ultimoPunto) {
            ctx.moveTo(this.ultimoPunto.x, this.ultimoPunto.y);
            ctx.lineTo(x, y);
        } else {
            ctx.moveTo(x, y);
            ctx.lineTo(x, y);
        }

        ctx.lineWidth = 45;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();

        this.ultimoPunto = { x, y };

        // Actualizar la máscara máximo una vez por frame
        if (!this.framePendiente) {
            this.framePendiente = true;
            requestAnimationFrame(() => {
                this.framePendiente = false;
                this.actualizarMascara();
            });
        }
    }

    finalizarRaspado() {
        if (this.raspando) this.comprobarProgreso();
        this.raspando = false;
        this.ultimoPunto = null;
    }

    comprobarProgreso() {
        const { width, height } = this.canvas;
        const datos = this.ctx.getImageData(0, 0, width, height).data;

        let transparentes = 0;
        let total = 0;

        // Muestreo para no revisar todos los píxeles
        for (let i = 3; i < datos.length; i += 400) {
            total++;
            if (datos[i] === 0) transparentes++;
        }

        if ((transparentes / total) * 100 >= 50) {
            this.revelar();
        }
    }

    revelar() {
        this.raspando = false;
        this.overlay.style.pointerEvents = "none";
        this.overlay.style.transition = "opacity 0.5s ease";
        this.overlay.style.opacity = "0";

        setTimeout(() => this.overlay.remove(), 500);

        console.log("¡Contenido descubierto!");
    }
}