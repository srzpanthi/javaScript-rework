const body= document.querySelector('body')
const h1= document.querySelector('#h1')
const buttons= document.querySelectorAll('.button')
buttons.forEach(function(button){
    button.addEventListener('click', function(e){
        if(e.target.id==='grey'){
            body.style.backgroundColor=e.target.id
            h1.style.color="white";
            
        }

        if(e.target.id==='white'){
            body.style.backgroundColor=e.target.id
        }

        if(e.target.id==='blue'){
            body.style.backgroundColor=e.target.id
        }

        if(e.target.id==='red'){
            body.style.backgroundColor=e.target.id
        }
    })
})