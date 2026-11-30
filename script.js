// Tema claro e escuro
const botaoTema = document.getElementById('tema');
function aplicarTema(claro) {
    document.body.classList.toggle('claro', claro);
    botaoTema.textContent = claro ? 'Tema escuro' : 'Tema claro';
}
if (botaoTema) {
    let temaSalvo = '';
    try { temaSalvo = localStorage.getItem('tema'); } catch (erro) { console.warn('Tema não armazenado.', erro); }
    aplicarTema(temaSalvo === 'claro');
    botaoTema.addEventListener('click', function () {
        const claro = !document.body.classList.contains('claro');
        aplicarTema(claro);
        try { localStorage.setItem('tema', claro ? 'claro' : 'escuro'); } catch (erro) { console.warn('Tema não armazenado.', erro); }
    });
}
// Galeria interativa
const janela = document.getElementById('janela-foto');
if (janela) {
    const ampliada = document.getElementById('foto-ampliada');
    document.querySelectorAll('.botao-foto').forEach(function (botao) {
        botao.addEventListener('click', function () {
            const imagem = botao.querySelector('img');
            ampliada.src = imagem.src;
            ampliada.alt = imagem.alt;
            janela.showModal();
        });
    });
    document.getElementById('fechar-foto').addEventListener('click', function () { janela.close(); });
    janela.addEventListener('click', function (evento) { if (evento.target === janela) janela.close(); });
}
// Movimento da foto de perfil: o CSS controla a rolagem (sticky).
const fotoPerfil = document.querySelector('.foto-perfil');
if (fotoPerfil) {
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)');
    function mover(x, y) {
        fotoPerfil.style.setProperty('--mouse-x', `${x}px`);
        fotoPerfil.style.setProperty('--mouse-y', `${y}px`);
        fotoPerfil.style.setProperty('--giro-y', `${x / 3}deg`);
        fotoPerfil.style.setProperty('--giro-x', `${-y / 3}deg`);
    }
    window.addEventListener('pointermove', function (evento) {
        if (reduzir.matches || evento.pointerType === 'touch') return;
        mover((evento.clientX / window.innerWidth - 0.5) * 44,
              (evento.clientY / window.innerHeight - 0.5) * 36);
    });
    document.documentElement.addEventListener('pointerleave', function () { mover(0, 0); });
}
