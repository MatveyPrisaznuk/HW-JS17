const buttonRef = document.querySelector("#header__button");
const inputRef = document.querySelector("#header__input");
buttonRef.textContent = inputRef.value;

const imageRef = document.querySelector(".header__image");
imageRef.src =
  "https://media.istockphoto.com/id/134398339/photo/4-month-old-british-shorthair-kitten-sitting-image-on-white.jpg?s=612x612&w=0&k=20&c=bPoX_gLlviXOz5JgJCV6qZAiIfVg1843k9Ad07yk3Ro=";

const linkRef = document.querySelector(".main__link");
linkRef.href = "./newpade.html";
const imageEl = document.querySelector(".main__image");
imageEl.alt = "cool squirrel";

const linkEl = document.querySelector(".footer__list .list__item .item__link");
linkEl.textContent = "New Text";
