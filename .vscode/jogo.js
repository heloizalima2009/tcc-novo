const photoFrame = document.getElementById('photoFrame');
const stage = document.querySelector('.studio-stage');
const shootBtn = document.getElementById('shoot-btn');
const promoModal = document.getElementById('promo-modal');
const flash = document.getElementById('flash');
const promoTitle = document.getElementById('promo-title');
const promoFeedback = document.getElementById('promo-feedback');
const prizeText = document.getElementById('prize-text');
const closeModalBtn = document.getElementById('close-modal-btn');
const couponBox = document.querySelector('.coupon-box');

shootBtn.addEventListener('click', () => {
    
    const stageRect = stage.getBoundingClientRect();
    const frameRect = photoFrame.getBoundingClientRect();

    
    const stageCenter = stageRect.left + (stageRect.width / 2);
    const frameCenter = frameRect.left + (frameRect.width / 2);

    
    const distanceToCenter = Math.abs(frameCenter - stageCenter);

    
    flash.classList.add('flash-active');
    setTimeout(() => flash.classList.remove('flash-active'), 250);


    const perfectHitTolerance = 6;

    if (distanceToCenter <= perfectHitTolerance) {
        
        promoTitle.innerText = "🎯 Alinhamento 100% Perfeito!";
        promoFeedback.innerText = "Incrível! Você obteve precisão milimétrica. A obra de arte Fine Art foi centralizada sem nenhuma distorção.";
        prizeText.innerText = "30% DE DESCONTO EM QUALQUER COLEÇÃO PREMIUM";
        couponBox.innerText = "CUPOM: LIMA100PERFECT";
    } else {
        
        promoTitle.innerText = "📸 Enquadramento Fora de Centro";
        promoFeedback.innerText = "Quase! A moldura ficou levemente deslocada do eixo dourado principal, resultando em uma captura descentralizada.";
        prizeText.innerText = "10% DE DESCONTO EM PRODUTOS ADICIONAIS";
        couponBox.innerText = "CUPOM: LIMAEXPO10";
    }

    
    promoModal.classList.remove('hidden');
});


closeModalBtn.addEventListener('click', () => {
    promoModal.classList.add('hidden');
    
    
    photoFrame.classList.remove('move-animation');
    void photoFrame.offsetWidth;
    photoFrame.classList.add('move-animation');
});
const btnSair = document.getElementById('exit-game-btn');

if (btnSair) {
    btnSair.addEventListener('click', function() {
        console.log("Botão X clicado!");
        
        window.location.href = 'fotografia.html'; 
    });
} else {
    console.error("Erro: Botão exit-game-btn não encontrado no HTML.");
}


let cliquesTentarNovamente = 0;
const limiteCliques = 2;
document.addEventListener('DOMContentLoaded', () => {
    const btnTentarNovamente = document.getElementById('close-modal-btn');
    const modal = document.getElementById('promo-modal');

    if (btnTentarNovamente) {
        btnTentarNovamente.addEventListener('click', () => {
            cliquesTentarNovamente++;

           
            if (cliquesTentarNovamente >= limiteCliques) {
                btnTentarNovamente.style.setProperty('display', 'none', 'important');
               
            }

            modal.classList.add('hidden');
        });
    }
});

