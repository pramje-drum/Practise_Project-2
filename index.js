// elements to select

let open_btn = document.querySelector("#model_open_button")
let model_cnt = document.querySelector("#model_container")
let close_btn = document.querySelector("#close_button")

open_btn.addEventListener('click', openModel)

function openModel(){
    model_cnt.style.display = 'block';
}


close_btn.addEventListener('click', closeModel)

function closeModel(){
    model_cnt.style.display = 'none';
}

window.addEventListener('click', disappear_model)

function disappear_model(event){
    if(event.target === model_cnt)
    {
        model_cnt.style.display = 'none';
    }
}

