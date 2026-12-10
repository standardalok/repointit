const audio = new Audio("songs/audio1.mp3");

let song_Arr=[
    {title:"song1",cover:"/full_stack_developer/projects/spotify clone/20_Pastel_Haze.jpg",song:"songs/audio1.mp3",singer:"singer_1"},
    {title:"song2",cover:"/full_stack_developer/projects/spotify clone/09_Cyber_Dystopia.jpg",song:"songs/audio2.mp3",singer:"singer_2"},
    {title:"song3",cover:"/full_stack_developer/projects/spotify clone/12_Wildflower.jpg",song:"songs/audio3.mp3",singer:"singer_3"},
    {title:"song4",cover:"/full_stack_developer/projects/spotify clone/06_Summer_Breeze.jpg",song:"songs/audio4.mp3",singer:"singer_4"},
    {title:"song5",cover:"/full_stack_developer/projects/spotify clone/16_Dream_State.jpg",song:"songs/audio5.mp3",singer:"singer_5"},
    {title:"song6",cover:"/full_stack_developer/projects/spotify clone/12_Wildflower.jpg",song:"songs/audio6.mp3",singer:"singer_6"},
    {title:"song7",cover:"/full_stack_developer/projects/spotify clone/02_Rainy_Window.jpg",song:"songs/audio7.mp3",singer:"singer_7"},
    {title:"song8",cover:"/full_stack_developer/projects/spotify clone/06_Summer_Breeze.jpg",song:"songs/audio8.mp3",singer:"singer_8"},
    {title:"song9",cover:"/full_stack_developer/projects/spotify clone/05_Starlight_Odyssey.jpg",song:"songs/audio9.mp3",singer:"singer_9"},
    {title:"song10",cover:"/full_stack_developer/projects/spotify clone/04_Electric_Pulse.jpg",song:"songs/audio10.mp3",singer:"singer_10"},
    {title:"song11",cover:"/full_stack_developer/projects/spotify clone/03_Neon_Hustle.jpg",song:"songs/audio11.mp3",singer:"singer_11"},
    {title:"song12",cover:"/full_stack_developer/projects/spotify clone/01_Midnight_Drive.jpg",song:"songs/audio12.mp3",singer:"singer_12"},
    {title:"song13",cover:"/full_stack_developer/projects/spotify clone/07_Velvet_Smoke.jpg",song:"songs/audio13.mp3",singer:"singer_13"},
    {title:"song14",cover:"/full_stack_developer/projects/spotify clone/08_Acoustic_Echoes.jpg",song:"songs/audio14.mp3",singer:"singer_14"},
    {title:"song15",cover:"/full_stack_developer/projects/spotify clone/09_Cyber_Dystopia.jpg",song:"songs/audio15.mp3",singer:"singer_15"},
    {title:"song16",cover:"/full_stack_developer/projects/spotify clone/10_Neon_Candy.jpg",song:"songs/audio16.mp3",singer:"singer_16"},
    {title:"song17",cover:"/full_stack_developer/projects/spotify clone/20_Pastel_Haze.jpg",song:"songs/audio17.mp3",singer:"singer_17"},
]


 
let card_image=document.querySelectorAll(".Daily_mix_content_image img");
let singer_name=document.querySelectorAll(".Daily_mix_content_message");
let curr_song_img=document.querySelector("#current_song_name_1 img");
let cur_song_name=document.querySelector("#Current_song_name_real");
let curr_singer=document.querySelector("#Current_singer_name_real");
let ganja_lover_button=document.querySelectorAll(".Daily_mix_content_image button")

song_Arr.forEach(function(item,index){
    card_image[index].src=item.cover;
})

song_Arr.forEach(function(item,index){
    singer_name[index].textContent=item.title;
})

const Audio_samp=new Audio();

let select_song=function(index){
    let songs=song_Arr[index-1].song;
    Audio_samp.pause();
    Audio_samp.src=songs; 
    Audio_samp.play();
    curr_song_img.src=song_Arr[index+2].cover;
    cur_song_name.textContent=song_Arr[index+2].title;
    curr_singer.textContent=song_Arr[index+2].singer;
};

let toggle_play_pause=function(index,nxt){
    ganja_lover_button[index].classList.add("ganja_lover_2");  
    ganja_lover_button[nxt].classList.remove("ganja_lover_2")
}

let song_cards=document.querySelectorAll(".Daily_mix_content[data-id]");

let highlight_song=function(index){
    song_cards.forEach(function(card){
        card.classList.remove("playing");      // un-highlight every card
    });
    song_cards[index-1].classList.add("playing");  // highlight the clicked one
};


