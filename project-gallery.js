// Project comparisons, photo browser and mobile navigation.
const $ = selector => document.querySelector(selector)
const projects = [["Floral wallpaper","I wrapped the pattern into the window recesses so the branches continue around the corners.","/assets/home-gallery/whole-room-after.webp","/assets/home-gallery/whole-room-before.webp","/assets/home-gallery/window-return.webp","/wallpaper-installation/assets/wallpaper-projects/full-room-after-angle.jpg"],
["LVP flooring","Light wood-look planks carry through the living and dining areas.","/selected_pics/kew.flooring.after.JPEG","/selected_pics/kew.flooring.before.JPEG","/selected_pics/flooring-install-light-floor.webp"],
["Kitchen cabinets","White shaker cabinets and a floating shelf brighten this compact kitchen.","/assets/home-gallery/kitchen-install-after.webp","/assets/home-gallery/kitchen-install-before.webp"],
["Nursery wallpaper","Soft botanical paper above painted paneling frames a reading nook.","/assets/home-gallery/newborn-room-after.webp","/assets/home-gallery/nursery-before.webp"],
["Drywall repair","I closed the ceiling opening and finished the drywall around the existing pipework.","/assets/home-gallery/ceiling-after.webp","/assets/home-gallery/ceiling-before.webp"],
["Rental turnover","Ceiling repairs and fresh paint helped get this kitchen ready for the next tenant.","/assets/home-services/turnover-after.webp","/assets/home-services/turnover-before.webp"],
["Stair flooring","New treads and finished edges connect the stairs to the landing.","/selected_pics/flooring-install-stairs-after.webp","/selected_pics/flooring-install-stairs-before.jpg"],
["Floral mural","An oversized floral print turns a blank wall into the focal point of the room.","/assets/home-gallery/floral-after.webp","/assets/home-gallery/floral-before.webp"]]
const slides = {
  "home": [
    [
      "/wallpaper-installation/assets/wallpaper-projects/full-room-after-angle.jpg",
      "Full-room wallpaper"
    ],
    [
      "/selected_pics/flooring-install-light-floor.webp",
      "Vinyl plank flooring"
    ],
    [
      "/assets/home-gallery/newborn-room-after.webp",
      "Nursery refresh"
    ]
  ],
  "wallpaper": [
    [
      "/assets/home-gallery/whole-room-after.webp",
      "Full-room wallpaper"
    ],
    [
      "/assets/home-gallery/window-return.webp",
      "Window detail"
    ],
    [
      "/assets/home-gallery/floral-after.webp",
      "Floral mural"
    ]
  ],
  "flooring": [
    [
      "/selected_pics/flooring-install-light-floor.webp",
      "Living room"
    ],
    [
      "/selected_pics/flooring-install-stairs-after.webp",
      "Stair detail"
    ],
    [
      "/selected_pics/flooring-install-dark-floor.webp",
      "Dark plank finish"
    ]
  ],
  "prelisting": [
    [
      "/assets/home-gallery/newborn-room-after.webp",
      "Paint & trim"
    ],
    [
      "/assets/home-gallery/ceiling-after.webp",
      "Ceiling repair"
    ],
    [
      "/selected_pics/kew.flooring.after.JPEG",
      "New flooring"
    ]
  ]
}[document.body.dataset.page]
let slide=0,active,detail
function hero(n){
 slide=(n+slides.length)%slides.length
 const [url,label]=slides[slide]
 $('#scene img').src=url
 $('#scene img').alt=label
 $('#caption').textContent=label
}
function toggle(open){
 $('#nav').classList.toggle('show',open)
 $('#menu').setAttribute('aria-expanded',open)
}

function view(n){
 const [title,desc,...photos]=projects[active]
 detail=(n+photos.length)%photos.length
 $('#viewer img').src=photos[detail]
 $('#viewer img').alt=title
 $('#viewer span').textContent=['After','Before'][detail]||'Project detail'
 $('#viewer h2').textContent=title
 $('#viewer p').textContent=desc
}
document.addEventListener('click',e=>{
 const el=e.target.closest('a,button')
 if(!el)return
 const d=el.dataset
 if(el.id==='menu')return toggle(!$('#nav').classList.contains('show'))
 toggle(false)
 if(el.matches('.close'))el.closest('dialog').close()
 if(d.step)$('#photo-dialog').open?view(detail+Number(d.step)):hero(slide+Number(d.step))
 if(d.view){active=+d.view;view(0);$('#photo-dialog').showModal()}
})
document.oninput=e=>{if(e.target.type==='range')e.target.parentElement.style.setProperty('--split',e.target.value+'%')}

document.onkeydown=e=>{if(e.key==='Escape')toggle(false)}
let start
document.addEventListener('touchstart',e=>start=e.touches[0].clientX)
document.addEventListener('touchend',e=>{
 const dx=start-e.changedTouches[0].clientX
 if(Math.abs(dx)>55&&e.target.matches('#viewer img,.hero img'))$('#photo-dialog').open?view(detail+Math.sign(dx)):hero(slide+Math.sign(dx))
})

if ($('#more')) $('#more').onclick = e => {
 document.querySelectorAll('#cards [hidden]').forEach(item=>item.hidden=false)
 e.target.remove()
 $('#cards article:nth-child(4) button').focus({preventScroll:true})
}
