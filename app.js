const HPUniverse = [
  {
    img: "https://thumb.wikimedia.org/wikipedia/en/thumb/d/d3/Hermione_Granger_poster.jpg/250px-Hermione_Granger_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
    role: "Hermione Granger",
    actor: "Emma Watson",
    gender: "female",
    house: "Gryffindor",
    wandCore: "dragon heartstring",
    isAlive: "yes",
  },
  {
    img: "https://citaty.info/files/portraits/drako-malfoi.jpeg",
    role: "Draco Malfoy",
    actor: "Tom Felton",
    gender: "male",
    house: "Slytherin",
    wandCore: "unicorn tail-haid",
    isAlive: "yes",
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr_dblT_2rYTZUsIxe8vBsVMl-7S8ExDcePC8f7szPhw&s=10",
    role: "Harry Potter",
    actor: "Daniel Radcliffe",
    gender: "male",
    house: "Gryffindor",
    wandCore: "phoenix feather",
    isAlive: "yes",
  },
  {
    img: "https://thumb.wikimedia.org/wikipedia/en/thumb/5/5e/Ron_Weasley_poster.jpg/250px-Ron_Weasley_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
    role: "Ron Weasley",
    actor: "Rupert Grint",
    gender: "male",
    house: "Gryffindor",
    wandCore: "unicorn hair",
    isAlive: "yes",
  },
  {
    img: "https://contentful.harrypotter.com/usf1vwtuqyxm/t6GVMDanqSKGOKaCWi8oi/74b6816d9f913623419b98048ec87d25/LunaLovegood_WB_F5_LunaLovegoodPromoCloseUp_Promo_080615_Port.jpg?q=75&fm=jpg&w=2560",
    role: "Luna Lovegood",
    actor: "Evanna Lynch",
    gender: "female",
    house: "Ravenclaw",
    wandCore: "unknown",
    isAlive: "yes",
  },
  {
    img: "https://i.pinimg.com/474x/0d/0d/d5/0d0dd5a05e323d244b812da09ba995aa.jpg",
    role: "Cedric Diggory",
    actor: "Robert Pattinson",
    gender: "male",
    house: "Hufflepuff",
    wandCore: "unicorn hair",
    isAlive: "no",
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQisjIp92nh9uTMOFuIdoJIfCQAbK0WlOGgppedochO361bgOQbp4bWVI2-&s=10",
    role: "Severus Snape",
    actor: "Alan Rickman",
    gender: "male",
    house: "Slytherin",
    wandCore: "unknown",
    isAlive: "no",
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkLjzbtbUaIXudHyXTHXN_KhmT-5eti1iWOQrObbZO753Jr0uVQQr5Cw45&s=10",
    role: "Bellatrix Lestrange",
    actor: "Helena Bonham Carter",
    gender: "female",
    house: "Slytherin",
    wandCore: "dragon heartstring",
    isAlive: "no",
  },
];

const input = document.querySelector(".name");
const cards = document.querySelector(".cards");
const select = document.querySelector(".mainSchool select");

printHP(HPUniverse);

function printHP(HPUniverse) {
  cards.innerHTML = "";
  if (!HPUniverse.length) return;

  for (let i = 0; i < HPUniverse.length; i++) {
    cards.innerHTML += `
      <div class="card">
        <img
          src="${HPUniverse[i].img}"
          alt="${HPUniverse[i].role}"
        />
        <div class="cardSpan">
          <span>${HPUniverse[i].role}</span>
          <span>Actor: ${HPUniverse[i].actor}</span>
          <span>Gender: ${HPUniverse[i].gender}</span>
          <span>House: ${HPUniverse[i].house}</span>
          <span>Wand core: ${HPUniverse[i].wandCore}</span>
          <span>Alive: ${HPUniverse[i].isAlive}</span>
        </div>
      </div>
    `;
  }
}

function filterHP() {
  const valueInput = input.value.toLowerCase().trim();
  const valueSelect = select.value;

  let newHPUniverse = [];

  HPUniverse.forEach((item) => {
    if (
      item.role.toLowerCase().trim().includes(valueInput) &&
      item.house.includes(valueSelect) &&
      !item.house.includes("Choose one")
    ) {
      newHPUniverse.push(item);
    } else if (
      item.actor.toLowerCase().trim().includes(valueInput) &&
      item.house.includes(valueSelect) &&
      !item.house.includes("Choose one")
    ) {
      newHPUniverse.push(item);
    }
  });

  printHP(newHPUniverse);
}

input.oninput = filterHP;
select.onchange = filterHP;
