
const accHeads = [...document.querySelectorAll('.accHeads')]

function onheadclick(eve){
  let getclassname = eve.target.className
  let getactive = document.querySelector('.accHeads.active')
  getactive?.classList.remove('active')

  eve.target.classList.add('active')
 
  if (getclassname.includes('active')) {
    eve.target.classList.remove('active')
  } else {
    eve.target.classList.add('active')
  }


}


accHeads.forEach(h4 => {
  h4.addEventListener('click', onheadclick)
})
