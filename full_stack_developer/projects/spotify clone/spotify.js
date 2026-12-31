let song_Arr=[
    {title:"song1",cover:"/full_stack_developer/projects/spotify clone/20_Pastel_Haze.jpg",song:"songs/audio1.mp3",singer:"singer_1"},
    {title:"song2",cover:"/full_stack_developer/projects/spotify clone/09_Cyber_Dystopia.jpg",song:"songs/audio2.mp3",singer:"singer_2"},
    {title:"song3",cover:"/full_stack_developer/projects/spotify clone/12_Wildflower.jpg",song:"songs/audio3.mp3",singer:"singer_3"},
    {title:"song4",cover:"/full_stack_developer/projects/spotify clone/06_Summer_Breeze.jpg",song:"songs/audio4.mp3",singer:"singer_4"},
    {title:"song5",cover:"/full_stack_developer/projects/spotify clone/16_Dream_State.jpg",song:"songs/audio5.mp3",singer:"singer_5"},
    {title:"song6",cover:"/full_stack_developer/projects/spotify clone/12_Wildflower.jpg",song:"songs/audio18.mp3",singer:"singer_6"},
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
let song_dur_var=document.querySelector("#song_total_time");
let song_time_exact=document.querySelector("#current_song_time");
let song_playing_time=document.querySelector("#song_playing_time input");
let play_next_previous_p3=document.querySelector("#play_next_previous_p3 img");
let volume_slider_element=document.querySelector("#slider_of_volume input");
let play_pause_button_id_experiment=document.querySelectorAll(".ex1 img");
let volume_icon=document.querySelector("#volume_icon img");
let shuffle_icon=document.querySelector("#shuffle_icon img");
let repeat_icon=document.querySelector("#repeat_icon img");

let shuffle=0;
let repeat=0;
let current_songs=[];
const Audio_samp=new Audio();
let song_play_status=0;
let selected_song;
let currentindex=-1;



for(let j=0;j<=32;j=j+2){
    card_image[j].src=song_Arr[j/2].cover;
}

song_Arr.forEach(function(item,index){
    singer_name[index].textContent=item.title;
})

let song_dur_format=function(x){
    let min=Math.floor(x/60);
    let sec=Math.floor(x%60);
    let total_time=`${min}:${sec}`;
    return total_time;
}

let repeat_change=function(){
    if(repeat==0){
        repeat_icon.src="/full_stack_developer/projects/spotify clone/repeat_on.svg"
        shuffle_icon.src="/full_stack_developer/projects/spotify clone/shuffle.svg"
        repeat=1;
        shuffle=0;
    }
    else{
        repeat_icon.src="/full_stack_developer/projects/spotify clone/repeat.svg"
        shuffle_icon.src="/full_stack_developer/projects/spotify clone/shuffle_on.svg"
        repeat=0;
        shuffle=1;
    }
}

let shuffle_change=function(){
    if(shuffle==0){
        shuffle_icon.src="/full_stack_developer/projects/spotify clone/shuffle_on.svg"
        repeat_icon.src="/full_stack_developer/projects/spotify clone/repeat.svg"
        shuffle=1;
        repeat=0;
    }
    else{
        shuffle_icon.src="/full_stack_developer/projects/spotify clone/shuffle.svg"
        repeat_icon.src="/full_stack_developer/projects/spotify clone/repeat_on.svg"
        shuffle=0;
        repeat=1;
    }
}



let select_song=function(index){
    if(selected_song==index)return;
    let songs=song_Arr[index-1].song;
    Audio_samp.src=songs; 
    curr_song_img.src=song_Arr[index-1].cover;
    cur_song_name.textContent=song_Arr[index-1].title;
    curr_singer.textContent=song_Arr[index-1].singer;
    selected_song=index;
    current_songs.push(selected_song);
    currentindex++;
};

let select_song_2=function(index){
    if(selected_song==index)return;
    let songs=song_Arr[index-1].song;
    Audio_samp.src=songs; 
    curr_song_img.src=song_Arr[index-1].cover;
    cur_song_name.textContent=song_Arr[index-1].title;
    curr_singer.textContent=song_Arr[index-1].singer;
    selected_song=index;
    currentindex--;
};

let select_song_3=function(index){
    if(selected_song==index)return;
    let songs=song_Arr[index-1].song;
    Audio_samp.src=songs; 
    curr_song_img.src=song_Arr[index-1].cover;
    cur_song_name.textContent=song_Arr[index-1].title;
    curr_singer.textContent=song_Arr[index-1].singer;
    selected_song=index;
    currentindex++;
};



let play_funct_pause_funct=function(){
    if(Audio_samp.paused){
        Audio_samp.play();
        song_play_status=1;
        play_next_previous_p3.src="/full_stack_developer/projects/spotify clone/pause.svg";
        for(let o=0;o<17;o++){
            if(o==(selected_song-1)){
                play_pause_button_id_experiment[o].src="/full_stack_developer/projects/spotify clone/transparent_pause.svg";
            }
            else{
                play_pause_button_id_experiment[o].src="/full_stack_developer/projects/spotify clone/transparent_play.svg";
            }
        }
    }
    else{
        Audio_samp.pause();
        song_play_status=0;
        play_pause_button_id_experiment[selected_song-1].src="/full_stack_developer/projects/spotify clone/transparent_play.svg";
        play_next_previous_p3.src="/full_stack_developer/projects/spotify clone/play.svg";
    }
};


let curr_song_time1=function(){
    song_time_exact.textContent=song_dur_format(Audio_samp.currentTime);
}

volume_slider_element.addEventListener("wheel",()=>{(volume_slider_element.value)++});


let play_pause_button=function(){
    if(Audio_samp.paused){
        Audio_samp.play()
        song_play_status=1;
        play_next_previous_p3.src="/full_stack_developer/projects/spotify clone/pause.svg";
    }
    else{
        Audio_samp.pause()
        song_play_status=0;
        play_next_previous_p3.src="/full_stack_developer/projects/spotify clone/play.svg";
        }
}

let meta_data_loader=function(){
    song_dur_var.textContent=song_dur_format(Audio_samp.duration);
    song_playing_time.max=Math.round(Audio_samp.duration);
}


let audio_mute=function(){
    Audio_samp.volume=0;
    volume_slider_element.value=0;
    volume_icon.src="/full_stack_developer/projects/spotify clone/volume_mute.svg";
}

let volume_slider=function(){
    Audio_samp.volume=(volume_slider_element.value/100);
}

volume_slider_element.addEventListener("input",volume_slider)
volume_slider_element.addEventListener("input",()=>{
    if(volume_slider_element.value==0){
        volume_icon.src="/full_stack_developer/projects/spotify clone/volume_mute.svg";
    }
    else if(volume_slider_element.value>0 && volume_slider_element.value<=50){
        volume_icon.src="/full_stack_developer/projects/spotify clone/volume_50.svg";
    }
    else if(volume_slider_element.value>50 && volume_slider_element.value<=75){
        volume_icon.src="/full_stack_developer/projects/spotify clone/volume_75.svg";
    }
    else{
        volume_icon.src="/full_stack_developer/projects/spotify clone/volume_100.svg";
    }   
})

let time_increasing=function(){
    song_playing_time.value=Audio_samp.currentTime;
}

let getting_song_time=function(){
    Audio_samp.currentTime=song_playing_time.value;
}


let previous_song_function=function(){
    if(Audio_samp.currentTime>5){
        Audio_samp.currentTime=0;
        song_playing_time.value=0;
    }
    else if(current_songs.length==0){
        alert("Their is no previous song");
    }
    else{
        if(currentindex==0){
            alert("Their is no previous song");
        }
        else {
            select_song_2(current_songs[currentindex-1]);
            Audio_samp.play();
            play_next_previous_p3.src="/full_stack_developer/projects/spotify clone/pause.svg";
        }
    }
};

let next_song_function=function(){
    if(current_songs.length==0){
        alert("Their is no next song");
    }
    else{
        if(currentindex==(current_songs.length-1)){
            alert("Their is no next song");
        }
        else {
            select_song_3(current_songs[currentindex+1]);
            Audio_samp.play();
            play_next_previous_p3.src="/full_stack_developer/projects/spotify clone/pause.svg";
        }
    }
};



song_playing_time.addEventListener("input",getting_song_time);

Audio_samp.addEventListener("timeupdate",curr_song_time1);
Audio_samp.addEventListener("loadedmetadata",meta_data_loader)
Audio_samp.addEventListener("timeupdate",time_increasing)
Audio_samp.addEventListener("ended",()=>{
    if(shuffle!=0)return        
    play_next_previous_p3.src="/full_stack_developer/projects/spotify clone/play.svg";
    play_pause_button_id_experiment[selected_song-1].src="/full_stack_developer/projects/spotify clone/transparent_play.svg";
})