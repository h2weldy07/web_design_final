
function createRaindrop(){
    const raindrop = document.createElement('div');
    raindrop.classList.add('raindrop'); 

    raindrop.style.left = Math.random() * window.innerWidth + 'px';  /*if you want the rain to be not at wide change window.innerwidth*/ 

    const duration = Math.random() * 1 + 0.5;
    raindrop.style.animationDuration = duration +'s';

    document.body.appendChild(raindrop); 

    setTimeout(()=> {
        raindrop.remove(); 
    }, duration * 1000);
}

setInterval(createRaindrop, 30); 



