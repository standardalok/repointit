const audio = new Audio("audio1.mp3");

let song_Arr=[
    {title:"song1",artist:"artist1",cover:"/full_stack_developer/projects/spotify clone/06_Summer_Breeze.jpg",song:"audio1.mp3"},
    {title:"song2",artist:"artist2",cover:"/full_stack_developer/projects/spotify clone/05_Starlight_Odyssey.jpg",song:"audio1.mp3"},
    {title:"song3",artist:"artist3",cover:"/full_stack_developer/projects/spotify clone/04_Electric_Pulse.jpg",song:"audio1.mp3"},
    {title:"song4",artist:"artist4",cover:"/full_stack_developer/projects/spotify clone/03_Neon_Hustle.jpg",song:"audio1.mp3"},
    {title:"song5",artist:"artist5",cover:"/full_stack_developer/projects/spotify clone/01_Midnight_Drive.jpg",song:"audio1.mp3"},
    {title:"song6",artist:"artist6",cover:"/full_stack_developer/projects/spotify clone/20_Pastel_Haze.jpg",song:"audio1.mp3"},
]

let card_image=document.querySelectorAll(".Daily_mix_content_image")

song_Arr.forEach(card_image())


