window.addEventListener('scroll', ()=>{
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = scrollTop / docHeight;

    const r = 0;
    const g = 6;
    const b = 28;

    const darken = Math.min(scrollPercent * 30, 100);

    const newR = Math.max(r - darken, 0);
    const newG = Math.max(g - darken, 0);
    const newB = Math.max(b - darken, 0);

    document.body.style.backgroundColor = `rgb(${newR}, ${newG}, ${newB})`;
})

const botao = document.querySelector('.play_trailer');
const destino = document.querySelector('.trailer');

botao.addEventListener('click', ()=>{
    destino.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
});