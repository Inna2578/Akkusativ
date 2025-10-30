const cardsData = {
  articles: [
    { front: "Im Kühlschrank gibt ___ Milch (die Milch)", back: "es gibt Milch" },
    { front: "Ich habe ___ neuen Mantel (der Mantel)", back: "Ich habe einen neuen Mantel" },
    { front: "Wir brauchen ___ Stuhl (der Stuhl)", back: "Wir brauchen einen Stuhl" },
    { front: "Siehst du ___ Frau (die Frau)?", back: "Siehst du die Frau?" },
    { front: "Er trägt heute ___ schwarzen Hut (der Hut).", back: "Er trägt heute einen schwarzen Hut." },
    { front: "Am Wochenende besuchen wir ___ Freunde (die Freunde).", back: "Wir besuchen die Freunde." },
    { front: "Kannst du bitte ___ Apfel (der Apfel) nehmen?", back: "Kannst du bitte den Apfel nehmen?" },
    { front: "Ich kaufe ___ Auto (das Auto).", back: "Ich kaufe ein Auto." },
    { front: "Meine Mutter verkauft ___ Wohnung (die Wohnung).", back: "Meine Mutter verkauft die Wohnung." },
    { front: "Es gibt hier ___ schönen Park (der Park).", back: "Es gibt hier einen schönen Park." }
  ],
  translate: [
    { front: "В этом городе есть большой рынок.", back: "In dieser Stadt gibt es einen großen Markt." },
    { front: "У меня есть интересная книга.", back: "Ich habe ein interessantes Buch." },
    { front: "Нам нужен новый компьютер.", back: "Wir brauchen einen neuen Computer." },
    { front: "Ты видишь мою сестру?", back: "Siehst du meine Schwester?" },
    { front: "Он носит белую рубашку и чёрные брюки.", back: "Er trägt ein weißes Hemd und eine schwarze Hose." },
    { front: "Мы часто навещаем наших родителей.", back: "Wir besuchen oft unsere Eltern." },
    { front: "Возьми, пожалуйста, мою сумку.", back: "Nimm bitte meine Tasche." },
    { front: "Я покупаю свежие овощи на рынке.", back: "Ich kaufe frisches Gemüse auf dem Markt." },
    { front: "Они продают старую машину.", back: "Sie verkaufen ein altes Auto." },
    { front: "Здесь есть уютное кафе.", back: "Hier gibt es ein gemütliches Café." }
  ]
};

let currentSet = [];
let currentIndex = 0;
let flipped = false;

function startMode(mode) {
  document.getElementById('menu').classList.remove('active');
  document.getElementById('cards').classList.add('active');
  currentSet = [...cardsData[mode]];
  currentIndex = 0;
  flipped = false;
  showCard();
}

function showCard() {
  const card = document.getElementById('card');
  card.classList.remove('flipped');
  card.querySelector('.front').textContent = currentSet[currentIndex].front;
  card.querySelector('.back').textContent = currentSet[currentIndex].back;
}

function flipCard() {
  document.getElementById('card').classList.toggle('flipped');
}

function nextCard() {
  currentIndex = (currentIndex + 1) % currentSet.length;
  showCard();
}

function prevCard() {
  currentIndex = (currentIndex - 1 + currentSet.length) % currentSet.length;
  showCard();
}

function shuffleCards() {
  currentSet.sort(() => Math.random() - 0.5);
  currentIndex = 0;
  showCard();
}

function goHome() {
  document.getElementById('cards').classList.remove('active');
  document.getElementById('menu').classList.add('active');
}

function closeApp() {
  window.close();
}