document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll('.counter');
    const speed = 60; 

    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;

            
            const inc = Math.ceil(target / speed);

            
            if (count < target) {
                
                if(target === 2400) {
                    
                    if (count + inc >= target) {
                        counter.innerText = "2.4k";
                    } else {
                        counter.innerText = ((count + inc)/1000).toFixed(1) + "k";
                    }
                } else {
                    counter.innerText = count + inc;
                }
                setTimeout(updateCount, 20);
            } else {
                if(target === 2400) {
                    counter.innerText = "2.4k";
                } else {
                    counter.innerText = target;
                }
            }
        };

        updateCount();
    });
});