const sections = document.querySelectorAll('.section');
const sectBtns = document.querySelectorAll('.controlls');
const sectBtn = document.querySelectorAll('.control');
const allSections = document.querySelector('.mainContent');

function pageTransitions() {
    //button click active class
    for(let i = 0; i < sectBtn.length; i++) {
        sectBtn[i].addEventListener('click', function() {
            let currBtn = document.querySelectorAll('.activeBtn');
            currBtn[0].className = currBtn[0].className.replace('activeBtn', '');
            this.className += ' activeBtn';
        })
    }

    //sections active class
    allSections.addEventListener('click', (event) => {
        const id = event.target.dataset.id;
        if (id) {
            //remove selected from the other button
            sectBtns.forEach((btn) => {
                btn.classList.remove('active');
            })
            event.target.classList.add('active');

            //hide other sections 
            sections.forEach((section) => {
                section.classList.remove('active');
            })

            const element = document.getElementById(id);
            element.classList.add('active'); 
        }
    })
}

pageTransitions();

