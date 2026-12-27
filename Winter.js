const allFlakes = [];


function createFlakes() {
    let body=document.querySelector("body");
    const flakes = [];
    const count = Math.floor(Math.random() * (50 - 25 + 1)) + 10;

    for (let i = 0; i < count; i++) {
        const size = 1.2 + Math.random() * 4;
        const flake = document.createElement("div");
        flake.style.cssText = `
            position: fixed;
            top: 0;
            left: ${Math.random() * 100}vw;
            width: ${size}px;
            height: ${size}px;
            background-color: white;
            border-radius: 50%;
        `;
        
        flakes.push({ element: flake, y: -Math.random() * window.innerHeight, speed: 0.1 + Math.random() * 0.8 });

        body.append(flake);
        
    }
    return flakes;
}

allFlakes.push(...createFlakes());
allFlakes.push(...createFlakes());
allFlakes.push(...createFlakes());
allFlakes.push(...createFlakes());
allFlakes.push(...createFlakes());

function fall() {
    document.querySelector("#snow").style.display="none";
    for (const f of allFlakes) {
        f.y += f.speed;
        if (f.y > window.innerHeight) f.y = 0; // back to the top
        f.element.style.transform = `translateY(${f.y}px)`;
    }
    requestAnimationFrame(fall);
    
}
function startSnowing(){
    document.querySelector("#snow").style.display = "none";
    document.querySelector("#audio").play();
    fall();
}