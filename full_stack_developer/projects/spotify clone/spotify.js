const audio = new Audio("songs/audio1.mp3");

let song_Arr=[
    {title:"song1",cover:"/full_stack_developer/projects/spotify clone/20_Pastel_Haze.jpg",song:"songs/songs/audio1.mp3"},
    {title:"song2",cover:"/full_stack_developer/projects/spotify clone/09_Cyber_Dystopia.jpg",song:"songs/songs/audio2.mp3"},
    {title:"song3",cover:"/full_stack_developer/projects/spotify clone/12_Wildflower.jpg",song:"songs/audio3.mp3"},
    {title:"song4",cover:"/full_stack_developer/projects/spotify clone/06_Summer_Breeze.jpg",song:"songs/audio4.mp3"},
    {title:"song5",cover:"/full_stack_developer/projects/spotify clone/16_Dream_State.jpg",song:"songs/audio5.mp3"},
    {title:"song6",cover:"/full_stack_developer/projects/spotify clone/12_Wildflower.jpg",song:"songs/audio6.mp3"},
    {title:"song6",cover:"/full_stack_developer/projects/spotify clone/02_Rainy_Window.jpg",song:"songs/audio7.mp3"},
    {title:"song6",cover:"/full_stack_developer/projects/spotify clone/06_Summer_Breeze.jpg",song:"songs/audio8.mp3"},
    {title:"song6",cover:"/full_stack_developer/projects/spotify clone/05_Starlight_Odyssey.jpg",song:"songs/audio9.mp3"},
    {title:"song6",cover:"/full_stack_developer/projects/spotify clone/04_Electric_Pulse.jpg",song:"songs/audio10.mp3"},
    {title:"song6",cover:"/full_stack_developer/projects/spotify clone/03_Neon_Hustle.jpg",song:"songs/audio11.mp3"},
    {title:"song6",cover:"/full_stack_developer/projects/spotify clone/01_Midnight_Drive.jpg",song:"songs/audio12.mp3"},
    {title:"song6",cover:"/full_stack_developer/projects/spotify clone/07_Velvet_Smoke.jpg",song:"songs/audio13.mp3"},
    {title:"song6",cover:"/full_stack_developer/projects/spotify clone/08_Acoustic_Echoes.jpg",song:"songs/audio14.mp3"},
    {title:"song6",cover:"/full_stack_developer/projects/spotify clone/09_Cyber_Dystopia.jpg",song:"songs/audio15.mp3"},
    {title:"song6",cover:"/full_stack_developer/projects/spotify clone/10_Neon_Candy.jpg",song:"songs/audio16.mp3"},
    {title:"song6",cover:"/full_stack_developer/projects/spotify clone/20_Pastel_Haze.jpg",song:"songs/audio17.mp3"},
]
 
let card_image=document.querySelectorAll(".Daily_mix_content_image img")

song_Arr.forEach(function(item,index){
    card_image[index].src=item.cover;
})



const Audio_samp=new Audio( );

function getGreeting() {
  const hour = new Date().getHours(); // 0 to 23

  if (hour < 12) {
    return "Good morning";
  } else if (hour < 18) {
    return "Good afternoon";
  } else {
    return "Good evening";
  }
}

document.getElementById("greeting").textContent = getGreeting();

