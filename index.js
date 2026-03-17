const TelegramBot = require('node-telegram-bot-api');

// 1. ASOSIY MA'LUMOTLAR
// Yangi tokenni shu yerga joylashtirdim
const TELEGRAM_TOKEN = "8653690452:AAFMasEBCcWMH_cFGI9DlNMwPpeGGvz4Tiw";
const ADMIN_ID = "7596585620"; 

const bot = new TelegramBot(TELEGRAM_TOKEN, { polling: true });

console.log("Professional Vizitka botingiz yangi tokenda ishga tushdi... 🚀");

// 2. /start BOSILGANDA
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const user = msg.from;

    // SIZGA HISOBOT (Mehmon haqida ma'lumot)
    const logToAdmin = `🚀 **Botda yangi mehmon!**\n\n` +
                       `👤 Ismi: ${user.first_name}\n` +
                       `🔗 Profil: [Bog'lanish](tg://user?id=${user.id})\n` +
                       `🆔 ID: ${user.id}`;
    
    bot.sendMessage(ADMIN_ID, logToAdmin, { parse_mode: 'Markdown' });

    // FOYDALANUVCHIGA CHIQADIGAN SALOMLASHISH
    const welcomeText = `👋 **Assalomu alaykum!**\n\n` +
                        `Ushbu platforma orqali siz **Alpha Coders** jamoasi mutaxassisi Muhiddin Kamoljonovning ijodiy ishlari, tajribasi va ko'nikmalari bilan tanishishingiz mumkin. 👇`;

    const opts = {
        reply_markup: {
            inline_keyboard: [
                [{ text: "🚀 Loyihalar (Portfolio) ✨", url: "https://portfoliome12.netlify.app/" }],
                [{ text: "👤 Mutaxassis haqida", callback_data: 'full_info' }],
                [{ text: "🛠 Texnologiyalar (Skills)", callback_data: 'skills' }],
                [{ text: "📸 Instagram", url: "https://instagram.com/muhiddin_ks" }, { text: "💎 Telegram", url: "https://t.me/muhiddin_kamoljonov" }],
                [{ text: "📞 Bog'lanish ma'lumotlari", callback_data: 'contacts' }]
            ]
        }
    };

    bot.sendMessage(chatId, welcomeText, { parse_mode: 'Markdown', ...opts });
});

// 3. TUGMALAR ISHLOVI
bot.on('callback_query', (query) => {
    const chatId = query.message.chat.id;
    const data = query.data;

    if (data === 'full_info') {
        const aboutText = `👨‍💻 **Ma'lumot:**\n\n` +
                          `• **Alpha Coders** jamoasining a'zolaridan biri.\n` +
                          `• Murakkab veb-tizimlar va raqamli yechimlar yaratuvchisi.\n` +
                          `• Innovatsion texnologiyalarni amaliyotga tatbiq etish bo'yicha mutaxassis.\n\n` +
                          `🎯 **Asosiy maqsad:** Mijozlar uchun yuqori sifatli va foydalanuvchiga qulay dasturiy mahsulotlar taqdim etish.`;
        bot.sendMessage(chatId, aboutText, { parse_mode: 'Markdown' });

    } else if (data === 'skills') {
        const skillsText = `🛠 **Texnik ko'nikmalar:**\n\n` +
                           `🌐 **Frontend:** React.js, JavaScript, modern CSS/HTML\n` +
                           `⚙️ **Backend:** Node.js, API integratsiyalar\n` +
                           `🎨 **Dizayn:** Figma, UI/UX tamoyillari\n` +
                           `📊 **Boshqa:** Git, GitHub, Cloud hostinglar`;
        bot.sendMessage(chatId, skillsText, { parse_mode: 'Markdown' });

    } else if (data === 'contacts') {
        const contactText = `📞 **Aloqa kanallari:**\n\n` +
                            `📱 Tel: +998 90 598 29 09\n` +
                            `📧 Email: muhiddinkamolov180@gmail.com\n` +
                            `📍 Manzil: O'zbekiston`;
        bot.sendMessage(chatId, contactText, { parse_mode: 'Markdown' });
    }

    bot.answerCallbackQuery(query.id);
});