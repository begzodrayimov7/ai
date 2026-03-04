// Elementlarni tanlab olish
const chatBox = document.getElementById('chatBox');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const typingIndicator = document.getElementById('typingIndicator');

sendBtn.addEventListener('click', sendMessage);

userInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
});

function sendMessage() {
    const text = userInput.value.trim();
    if (text === "") return;

    addMessage(text, 'user-message');
    userInput.value = '';

    typingIndicator.style.display = 'block';
    chatBox.scrollTop = chatBox.scrollHeight;

    setTimeout(() => {
        const botResponse = getBotResponse(text);
        typingIndicator.style.display = 'none';
        addMessage(botResponse, 'bot-message');
    }, 1000); 
}

function addMessage(text, className) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', className);
    messageDiv.textContent = text;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight; 
}

function getBotResponse(input) {
    input = input.toLowerCase();

 
  

    if (input.includes("salom") || input.includes("assalomu")) {
        return "Assalomu alaykum! 😊 Ishlaringiz yaxshimi?";
    }
    else if (input.includes("qalaysan") || input.includes("nima gap")) {
        return "Men shunchaki kodman 🤖, lekin a'lo darajadaman! Sizchi?";
    }
    else if (input.includes("isming") || input.includes("kimsan")) {
        return "Mening ismim JS Bot 🤖. Men siz bilan suhbatlashish uchun yaratildim.";
    }
    else if (input.includes("yosh") || input.includes("necha yosh")) {
        return "Men yoshga ega emasman 😅 Men doimiy yangilanib turadigan dasturman.";
    }
    else if (input.includes("qayerdansan") || input.includes("qayerda yashaysan")) {
        return "Men internetda yashayman 🌍. Brauzeringiz ichidaman 😉";
    }
    else if (input.includes("nima qilyapsan")) {
        return "Siz bilan suhbatlashyapman 😎";
    }
    else if (input.includes("ob havo") || input.includes("havo")) {
        return "Ob-havo ma'lumotini hozircha tekshira olmayman 🌤️ Lekin tashqariga qarab ko‘ring 😄";
    }
    else if (input.includes("soat nechchi") || input.includes("vaqt")) {
        return "Hozirgi vaqt: " + new Date().toLocaleTimeString();
    }
    else if (input.includes("sana") || input.includes("bugun nechanchi")) {
        return "Bugungi sana: " + new Date().toLocaleDateString();
    }
    else if (input.includes("hazil") || input.includes("kulgi")) {
        const jokes = [
            "Nega dasturchilar qorong‘uni yaxshi ko‘radi? Chunki light attract bugs! 😂",
            "Dasturchi nima dedi? console.log('Salom') 😎",
            "Nega JavaScriptni yoqtirmaslik kerak? Chunki u hamma joyda undefined 🤯",
            "Nega programmistlar sovuqni yaxshi ko‘radi? Chunki ular chill() qiladilar 😄",
            "Qushlar kompyuter haqida gaplashsa, ular tweet qiladi 🐦"
        ];
        return jokes[Math.floor(Math.random() * jokes.length)];
    }
    else if (input.includes("futbol")) {
        return "Futbol zo‘r o‘yin ⚽ Qaysi jamoaga muxlissiz?";
    }
    else if (input.includes("real madrid")) {
        return "Real Madrid ⚪ Juda kuchli klub! 14+ Chempionlar Ligasi yutgan 😎";
    }
    else if (input.includes("barcelona")) {
        return "Barcelona 🔵🔴 Messi davri juda zo‘r bo‘lgan 🔥";
    }
    else if (input.includes("chelsea")) {
        return "Chelsea 🔵 Stamford Bridge’da o‘yinlar ajoyib bo‘ladi 💙";
    }
    else if (input.includes("game") || input.includes("o'yin")) {
        return "O‘yinlar 🎮 har doim qiziqarli! Siz qaysi o‘yinni yoqtirasiz?";
    }
    else if (input.includes("film") || input.includes("kino")) {
        return "Film mavzusida gaplashsak, men yangi yoki klassiklarni bilaman 🎬";
    }
    else if (input.includes("multfilm") || input.includes("cartoon")) {
        return "Multfilmlar kulgili va foydali bo‘lishi mumkin 😄 Sizning sevimli multfilmingiz qaysi?";
    }
    else if (input.includes("musiqa") || input.includes("qo'shiq")) {
        return "Musiqa ruhni ko‘targanida zo‘r 🎵 Siz nima tinglaysiz?";
    }
    else if (input.includes("mem") || input.includes("hazil rasmlar")) {
        return "Memlar 🤣 har doim kayfiyatni ko‘taradi!";
    }
    else if (input.includes("hayot")) {
        return "Hayot — bu qiziqarli va o‘rganishga to‘la sayohat 🌟";
    }
    else if (input.includes("taom") || input.includes("osh") || input.includes("non")) {
        return "Men yeyolmayman 😅 Lekin taomlar haqida gapirishni yoqtiraman 🍲";
    }
    else if (input.includes("sayohat") || input.includes("safar")) {
        return "Sayohat qiziqarli! 🌍 Qayerga borishni xohlaysiz?";
    }
    else if (input.includes("kitob") || input.includes("o'qish")) {
        return "Kitoblar bilim manbai 📚 Siz qaysi kitobni o‘qiyapsiz?";
    }
    else if (input.includes("motivatsiya") || input.includes("ilhom")) {
        const quotes = [
            "Har kuni oz-ozdan o‘rganing, bir kunda zo‘r bo‘lasiz 🚀",
            "Xatolardan qo‘rqmang, ular sizni kuchaytiradi 💪",
            "Katta maqsadlar kichik qadamlar bilan amalga oshadi 🌟",
            "Bugun qilgan ishlaringiz ertangi muvaffaqiyatning boshlanishi 🏆",
            "Harakat qilmagan odam hech narsaga erisha olmaydi 🔥"
        ];
        return quotes[Math.floor(Math.random() * quotes.length)];
    }
    else if (input.includes("rahmat") || input.includes("thanks")) {
        return "Arzimaydi 😊 Yana savollaringiz bo‘lsa, bemalol so‘rashingiz mumkin.";
    }
    else if (input.includes("bay") || input.includes("xayr")) {
        return "Xayr! 👋 Ko‘rishguncha!";
    }
    else if (input.includes("sport")) {
        return "Sport sog‘lom turmush uchun zarur 💪 Siz qaysi sportni yoqtirasiz?";
    }
    else if (input.includes("ilm") || input.includes("ta’lim")) {
        return "Bilim kuchdir 📚 Har kuni yangi narsani o‘rganing!";
    }
    else if (input.includes("do‘stlik") || input.includes("friend")) {
        return "Do‘stlik qimmatli 🤝 Yaxshi do‘stlar har doim yoningizda bo‘ladi.";
    }
    else if (input.includes("sayt") || input.includes("web")) {
        return "Web saytlar har kuni dunyoni bog‘lab turadi 🌐";
    }
    else if (input.includes("internet")) {
        return "Internet — axborot okeani 🌊 Foydali narsalarni topish mumkin!";
    }
    else if (input.includes("html")) {
        return "Javob yoq";
    }
    
    else {
        return "Hmm 🤔 Bu savolga hali javobim yo‘q. Boshqa narsa so‘rab ko‘ring.";
    }
   
}

