const body = document.getElementsByTagName("body")[0];
const canvas = document.createElement("canvas");
canvas.width = window.innerWidth; // Define a largura do canvas para ocupar toda a janela
canvas.height = window.innerHeight; // Define a altura do canvas para ocupar toda a janela
body.appendChild(canvas);
const ctx = canvas.getContext("2d");
const arco = document.getElementsByTagName("arco");
const objarco = {
    x: 100,
    y: 100,
    r: 50,
    cor: "red",
    desenhar: function (x, y, raio, cor, radianos) {
        ctx.beginPath();
        ctx.arc(x || this.x,
            y || this.y,
            raio || this.r,
            0,
            radianos || 2 * Math.PI, true);
        ctx.fillStyle = cor || this.cor;
        ctx.fill();
        ctx.closePath();
    }
};
function desenharformas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    

    if (arco) {
        for (let a of arco) {

            let raio = a.getAttribute("raio");
            let posX = a.getAttribute("posX");
            let posY = a.getAttribute("posY");
            let cor = a.getAttribute("cor");
            let mover = a.getAttribute("mover");
            let graus = parseInt(a.getAttribute("graus"));
            let radianos = graus * (Math.PI / 180);
            if (mover) {
                posX++;
                a.setAttribute("posX", posX);
            }
            objarco.desenhar(posX, posY, raio, cor, radianos);
        }
    }
    requestAnimationFrame(desenharformas);
}
desenharformas();


