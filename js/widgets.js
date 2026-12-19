(function() {
    // 50 Уникальных юзернеймов
    const randomUsers = [
        { name: "Кибер-Ронин", handle: "@cyber_ronin" }, { name: "xX_N1nj4_Xx", handle: "@xx_n1nj4_xx" },
        { name: "Токийская Ночь", handle: "@tokyo_night" }, { name: "pivzavod_enjoyer", handle: "@pivzavod_enjoyer" },
        { name: "zxcursed_fan", handle: "@zxcursed_ghoul" }, { name: "nagibator2010", handle: "@nagibator2010" },
        { name: "Udon_Master_99", handle: "@udon_master" }, { name: "sad_cat_1337", handle: "@sad_cat_1337" },
        { name: "K1ra_Y0sh1kag3", handle: "@hand_lover_kira" }, { name: "dead_inside_ghoul", handle: "@dead_inside_1000_7" },
        { name: "b1g_b0ss_420", handle: "@b1g_b0ss_420" }, { name: "kebab_killer", handle: "@kebab_killer" },
        { name: "uwu_destroyer_69", handle: "@uwu_destroyer" }, { name: "tokyo_drift_king", handle: "@han_seoul_oh" },
        { name: "R4men_L0rd", handle: "@r4men_l0rd" }, { name: "shrek_is_love", handle: "@shrek_is_life" },
        { name: "cyber_psycho_77", handle: "@david_m" }, { name: "anon_00912", handle: "@anon_00912" },
        { name: "S1lver_H4nd", handle: "@wake_up_samurai" }, { name: "pepe_the_frog", handle: "@pepe_sad" },
        { name: "Glitch_b0y", handle: "@glitch_b0y" }, { name: "doge_coin_holder", handle: "@to_the_moon_jp" },
        { name: "Neo_N33t", handle: "@neo_n33t" }, { name: "g0dz1lla_f4n", handle: "@g0dz1lla_f4n" },
        { name: "weeb_m4ster_00", handle: "@weeb_m4ster" }, { name: "tentacle_senpai", handle: "@tentacle_senpai" },
        { name: "k4w4ii_d3su", handle: "@k4w4ii_d3su" }, { name: "Sh1n1gam1_Ryuk", handle: "@apple_lover_ryuk" },
        { name: "Y4kuz4_B0ss", handle: "@kiryu_kazuma" }, { name: "M3ch4_P1l0t", handle: "@get_in_the_robot" },
        { name: "V4p0rw4v3_G0d", handle: "@aesthetic_vibes" }, { name: "N30n_D3m0n", handle: "@n30n_d3m0n" },
        { name: "B4k4_G4ijin", handle: "@b4k4_g4ijin" }, { name: "W4ifu_Hunt3r", handle: "@w4ifu_hunt3r" },
        { name: "H3nt4i_Pr0", handle: "@culture_man" }, { name: "M4ng4_R34d3r", handle: "@m4ng4_r34d3r" },
        { name: "Ot4ku_K1ng", handle: "@ot4ku_k1ng" }, { name: "S3np4i_N0t1c3_M3", handle: "@s3np4i_pls" },
        { name: "Tsund3r3_Qu33n", handle: "@b-baka" }, { name: "Y4nd3r3_Ch4n", handle: "@y4nd3r3_ch4n" },
        { name: "K4m1k4z3_B0y", handle: "@k4m1k4z3" }, { name: "S4mur4i_J4ck", handle: "@gotta_get_back" },
        { name: "N1nj4_G4id3n", handle: "@ryu_hayabusa" }, { name: "M3t4l_G34r", handle: "@a_weapon_to_surpass" },
        { name: "S0l1d_Sn4k3", handle: "@dummy_thicc" }, { name: "T3tsu0", handle: "@kanedaaaa" },
        { name: "K4n3d4", handle: "@tetsuo_bike" }, { name: "Y4m4g4t4", handle: "@rip_yamagata" },
        { name: "K41", handle: "@akira_kai" }, { name: "Ry0", handle: "@shenmue_ryo" }
    ];

    const avatarNumbers = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32];
    let availableAvatars = avatarNumbers.map(n => `A${n}.jpg`);

    function shuffle(array) {
        let currentIndex = array.length, randomIndex;
        while (currentIndex !== 0) {
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;
            [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
        }
        return array;
    }

    const commentTexts = [
        "Метро Намбоку встало намертво, я застрял на пересадке уже три часа",
        "Кто-нибудь знает, что вообще произошло на Намбоку?!",
        "Моя сестра ехала в этом поезде, не выходит на связь, молитесь за нас",
        "Держись, всё будет хорошо, главное что она жива",
        "2300 пострадавших... это не диверсия, это война",
        "Полиция говорит про «неисправность электросети», вы серьёзно?",
        "Видео с экранов уже в сети, там чувак в противогазе, жесть",
        "«Радуйтесь, пока можете» — у меня мурашки",
        "Что за «Мерзость»? Первый раз слышу такое название",
        "Триада так не работает, это явно кто-то новый",
        "Триада уже ищет его, помяните мои слова, ему не жить",
        "Триада всегда ставит район выше полиции, так что ждём результатов",
        "Скрипичная классика на фоне — кто так делает, это больной ублюдок",
        "Он ещё и смеялся в камеру, я не могу",
        "Как он обесточил всё метро в одиночку? Где была охрана?",
        "Охрану стянули к вагонам, он всё продумал заранее",
        "Говорят, он ходил по станции в гавайской рубашке как турист, и никто не заметил",
        "Гавайская рубашка и шорты, а потом такое. Мир сошёл с ума",
        "Больницы Токио переполнены, нужны доноры, кто может — сдавайте кровь",
        "Уже сдал, очередь огромная, спасибо всем",
        "Я работаю в больнице, смены по 20 часов, пожалуйста не выходите на улицу без нужды",
        "Спасибо вам, врачи, вы настоящие герои",
        "Кто-нибудь может скинуть список пострадавших?",
        "Сайт токийской полиции лёг, ничего не открывается",
        "Награду за его голову уже объявили, смотрите в даркнете",
        "15 миллионов баксов? Да я бы сам его поймал",
        "Ага, поймал бы, ты метро-то без карты найти не можешь",
        "Он не оставил ни отпечатков, ни волос. Это не любитель",
        "Станцию, через которую он ушёл, вроде вычислили, но след ложный",
        "Мне страшно ехать на работу, а другого пути нет",
        "Берите такси или пешком, метро сегодня не вариант",
        "Все эти «счастливые лица» ему не понравились, судя по его речи",
        "Ему никто не нужен, он просто псих, который хочет нас напугать",
        "Власти опять скрывают масштаб, цифры занижены, зуб даю",
        "В новостях говорят меньше, чем в нашем чате в десять раз",
        "Дети были в тех вагонах, у меня нет слов",
        "Я в соседнем вагоне был, ничего не понял, просто погас свет",
        "Свет погас, потом завопили люди. Я никогда этого не забуду",
        "Береги себя, брат, рад что ты цел",
        "Завтра в школе объявят выходной, говорят, весь город на ушах",
        "Хоть бы это был конец, а не начало",
        "«Мерзость» заявила о себе громко, дальше будет хуже",
        "Не подавайте ему повода, не распространяйте его видео",
        "Согласен, видео надо банить",
        "Вечером выйду на улицу, зажгу свечу у станции Намбоку",
        "Присоединюсь, давайте все вместе придём",
        "Пусть триада достанет его раньше, чем полиция",
        "Держитесь, Токио, мы переживём и это",
        "Я видел, как людей выводили из тоннеля, это было страшно",
        "Правосудие в этом городе — это либо триада, либо никто"
    ];

    function generateDefaultComments() {
        let defaultList = [];
        let shuffledUsers = shuffle([...randomUsers]);
        let shuffledTexts = shuffle([...commentTexts]);
        let extendedAvatars = [...availableAvatars, ...availableAvatars].slice(0, 50);
        let shuffledAvatars = shuffle(extendedAvatars);

        for (let i = 0; i < 50; i++) {
            let randomMinutes = (i + 1) * 2;
            defaultList.push({
                author: shuffledUsers[i].name, handle: shuffledUsers[i].handle, text: shuffledTexts[i],
                time: `${randomMinutes} мин`, avatar: `images/Avatar/${shuffledAvatars[i]}`, isUser: false
            });
        }
        return defaultList;
    }

    let savedComments = localStorage.getItem('tokyo_times_x_comments_v2');
    let commentsData = savedComments ? JSON.parse(savedComments) : generateDefaultComments();

    function renderComments() {
        let html = '';
        commentsData.forEach(item => {
            let avatarContent = item.avatar ? `<img src="${item.avatar}" alt="User">` : (item.isUser ? item.author.charAt(1).toUpperCase() : '');
            let avatarStyle = (!item.avatar && item.isUser) ? 'background: #1d9bf0; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 14px;' : '';
            html += `<div class="tweet comment-tweet ${item.isUser ? 'user-comment' : ''}"><div class="tweet-avatar" style="${avatarStyle}">${avatarContent}</div><div class="tweet-content"><div class="tweet-author"><strong>${item.author}</strong> <span class="tweet-handle">${item.handle}</span> &middot; ${item.time}</div><div class="tweet-text">${item.text}</div></div></div>`;
        });
        return html;
    }

    const tweetActionsHTML = `
        <style>
            .tweet-actions { display: flex; justify-content: space-between; margin-top: 15px; color: #71767b; font-size: 13px; max-width: 425px; user-select: none; }
            .tweet-action-btn { display: flex; align-items: center; gap: 4px; cursor: pointer; transition: 0.2s; color: #71767b; fill: currentColor; }
            .tweet-action-btn .icon-bg { display: flex; align-items: center; justify-content: center; width: 34px; height: 34px; border-radius: 50%; transition: 0.2s; margin: -7px 0; }
            .tweet-action-btn.btn-reply:hover .icon-bg { background-color: rgba(29, 155, 240, 0.1); color: #1d9bf0; }
            .tweet-action-btn.btn-reply:hover, .tweet-action-btn.btn-reply.active { color: #1d9bf0; }
            .tweet-action-btn.btn-rt:hover .icon-bg { background-color: rgba(0, 186, 124, 0.1); color: #00ba7c; }
            .tweet-action-btn.btn-rt:hover, .tweet-action-btn.btn-rt.active { color: #00ba7c; }
            .tweet-action-btn.btn-like:hover .icon-bg { background-color: rgba(249, 24, 128, 0.1); color: #f91880; }
            .tweet-action-btn.btn-like:hover, .tweet-action-btn.btn-like.active { color: #f91880; }
            .tweet-action-btn.btn-view:hover .icon-bg { background-color: rgba(29, 155, 240, 0.1); color: #1d9bf0; }
            .tweet-action-btn.btn-view:hover, .tweet-action-btn.btn-view.active { color: #1d9bf0; }
            .tweet-action-btn.btn-bm:hover .icon-bg { background-color: rgba(29, 155, 240, 0.1); color: #1d9bf0; }
            .tweet-action-btn.btn-bm:hover, .tweet-action-btn.btn-bm.active { color: #1d9bf0; }
            .tweet-action-btn.btn-share:hover .icon-bg { background-color: rgba(29, 155, 240, 0.1); color: #1d9bf0; }
            .tweet-action-btn.btn-share:hover, .tweet-action-btn.btn-share.active { color: #1d9bf0; }
        </style>
        <div class="tweet-actions">
            <div class="tweet-action-btn btn-reply">
                <div class="icon-bg"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M1.998 21.008c0 .285.234.521.519.521.109 0 .216-.034.304-.097l4.316-3.033h13.342c1.928 0 3.504-1.576 3.504-3.504V5.504C23.984 3.576 22.408 2 20.48 2H3.498C1.57 2-.006 3.576-.006 5.504v15.504zM2.498 5.504c0-.552.449-1 1-1h16.982c.552 0 1 .448 1 1v9.391c0 .552-.448 1-1 1H6.559l-4.061 2.853V5.504z"></path></svg></div>
                <span class="count">5</span>
            </div>
            <div class="tweet-action-btn btn-rt">
                <div class="icon-bg"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z"></path></svg></div>
                <span class="count">285</span>
            </div>
            <div class="tweet-action-btn btn-like">
                <div class="icon-bg">
                    <svg class="icon-empty" viewBox="0 0 24 24" width="18" height="18"><path d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z"></path></svg>
                    <svg class="icon-filled" viewBox="0 0 24 24" width="18" height="18" style="display:none;"><path d="M20.884 13.19c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3C7.121 18.31 4.471 15.67 3.119 13.19 1.928 11.01 1.618 8.01 2.81 5.65 3.5 4.34 4.747 3.28 6.29 2.92c1.764-.42 3.651.13 5.05 1.5.83.84 1.34 2 1.34 2s.51-1.16 1.34-2c1.399-1.37 3.286-1.92 5.05-1.5 1.543.36 2.79 1.42 3.48 2.73 1.192 2.36.882 5.36-.31 7.54z"></path></svg>
                </div>
                <span class="count">4 тыс.</span>
            </div>
            <div class="tweet-action-btn btn-view">
                <div class="icon-bg"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M8.75 21V3h2v18h-2zM18 21V8.5h2V21h-2zM4 21l.004-10h2L6 21H4zm9.248 0v-7h2v7h-2z"></path></svg></div>
                <span>32 тыс.</span>
            </div>
            <div style="display: flex;">
                <div class="tweet-action-btn btn-bm">
                    <div class="icon-bg">
                        <svg class="icon-empty" viewBox="0 0 24 24" width="18" height="18"><path d="M4 4.5C4 3.12 5.119 2 6.5 2h11C18.881 2 20 3.12 20 4.5v18.44l-8-5.71-8 5.71V4.5zM6.5 4c-.276 0-.5.22-.5.5v14.56l6-4.29 6 4.29V4.5c0-.28-.224-.5-.5h-11z"></path></svg>
                        <svg class="icon-filled" viewBox="0 0 24 24" width="18" height="18" style="display:none;"><path d="M4 4.5C4 3.12 5.119 2 6.5 2h11C18.881 2 20 3.12 20 4.5v18.44l-8-5.71-8 5.71V4.5z"></path></svg>
                    </div>
                </div>
                <div class="tweet-action-btn btn-share">
                    <div class="icon-bg"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41l-3.3 3.3-1.41-1.42L12 2.59zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z"></path></svg></div>
                </div>
            </div>
        </div>
    `;

    const authorHeaderHTML = `
        <div class="tweet-author" style="display: flex; align-items: center; flex-wrap: wrap; margin-bottom: 5px;">
            <strong style="display: flex; align-items: center; gap: 4px; color: #fff;">
                Токийский Патруль 
                <svg viewBox="0 0 22 22" width="18" height="18" fill="#1d9bf0"><g><path d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.689.878.635.132 1.294.084 1.902-.139.271.586.702 1.084 1.241 1.439.54.354 1.167.551 1.813.569.647-.016 1.276-.213 1.817-.568s.972-.854 1.245-1.44c.604.223 1.26.272 1.897.14.632-.13 1.216-.435 1.686-.882.445-.47.751-1.054.882-1.687.13-.633.083-1.29-.14-1.897.586-.273 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"></path></g></svg>
            </strong> 
            <span class="tweet-handle">@tokyo_guard</span> 
            <span style="color: #71767b; margin-left: 4px;">&middot; 12 мин. назад</span>
        </div>
    `;

    const widgetsHTML = `
        <div class="auth-modal" id="authModal">
            <div class="auth-box">
                <span class="close-auth-btn" id="closeAuth">&times;</span>
                <h3>Система доступа</h3>
                <div class="auth-input-group">
                    <label>Идентификатор</label>
                    <input type="text" id="authLogin" class="auth-input" placeholder="Введите логин">
                </div>
                <div class="auth-input-group">
                    <label>Ключ безопасности</label>
                    <input type="text" id="authPass" class="auth-input" placeholder="Введите пароль">
                </div>
                <button class="auth-btn" id="loginBtn">Войти</button>
            </div>
        </div>

        <div class="auth-modal" id="twitterModal">
            <div class="twitter-box">
                <div class="twitter-header">
                    <span class="twitter-logo">𝕏</span>
                    <span class="close-auth-btn" id="closeTwitter">&times;</span>
                </div>
                <div class="twitter-feed" id="twitterFeedContainer">
                    <div class="tweet main-post">
                        <div class="tweet-avatar">
                            <img src="images/Avatar/AX.jpg" alt="Admin" onerror="this.style.display='none'">
                        </div>
                        <div class="tweet-content">
                            ${authorHeaderHTML}
                            <div class="tweet-text" style="font-size: 16px; font-weight: bold; margin-bottom: 10px;">
                                ⚠️ СРОЧНО: В метро Токио на станции Намбоку произошла диверсия. Вагоны выведены из строя, подземка обесточена, по предварительным данным пострадали не менее 2300 человек. Личность нападавшего неизвестна. Просим граждан не пользоваться метро и не мешать работе экстренных служб!
                            </div>
                            <div class="main-post-image">
                                <img src="images/news/X2.jpg" alt="Incident" class="zoomable-img" onerror="this.onerror=function(){this.src='images/news/Pic1.jpg'};this.src='images/news/X1.jpg'">
                            </div>
                            ${tweetActionsHTML}
                        </div>
                    </div>
                    <div class="tweet-composer">
                        <div class="tweet-avatar" style="background: #222;"></div>
                        <div class="composer-box">
                            <input type="text" id="commentAuthorInput" placeholder="@ваш_ник" class="composer-nick-input">
                            <div class="composer-row">
                                <input type="text" id="commentTextInput" placeholder="Опубликовать ответ..." class="composer-input">
                                <button id="sendCommentBtn" class="composer-btn">Ответить</button>
                            </div>
                        </div>
                    </div>
                    <div class="comments-divider">ОТВЕТЫ И ОБСУЖДЕНИЯ</div>
                    <div id="commentsList">
                        ${renderComments()}
                    </div>
                </div>
            </div>
        </div>

        <div class="twitter-lightbox" id="imageLightbox">
            <button class="lightbox-close">&times;</button>
            <div class="lb-left-pane">
                <img class="lb-image" id="lightboxImg" alt="Full Image">
            </div>
            <div class="lb-right-pane">
                <div class="lb-post-header">
                    <div class="tweet-avatar">
                        <img src="images/Avatar/AX.jpg" alt="Admin" onerror="this.style.display='none'">
                    </div>
                    <div>
                        ${authorHeaderHTML}
                    </div>
                </div>
                <div class="lb-post-text">
                    ⚠️ СРОЧНО: В метро Токио на станции Намбоку произошла диверсия. Вагоны выведены из строя, подземка обесточена, по предварительным данным пострадали не менее 2300 человек. Личность нападавшего неизвестна. Просим граждан не пользоваться метро и не мешать работе экстренных служб!
                    ${tweetActionsHTML}
                </div>
                <div class="tweet-composer lb-composer">
                    <div class="tweet-avatar" style="background: #222;"></div>
                    <div class="composer-box">
                        <input type="text" id="lbCommentAuthor" placeholder="@ваш_ник" class="composer-nick-input">
                        <div class="composer-row">
                            <input type="text" id="lbCommentText" placeholder="Опубликовать ответ..." class="composer-input">
                            <button id="lbSendBtn" class="composer-btn">Ответить</button>
                        </div>
                    </div>
                </div>
                <div class="comments-divider">ОТВЕТЫ И ОБСУЖДЕНИЯ</div>
                <div class="lb-comments-list" id="lbCommentsList">
                    ${renderComments()}
                </div>
            </div>
        </div>

        <div class="widget-wrapper">
            <a href="#" class="floating-widget" id="twitterBtn">
                <div class="widget-tab">СЕТЬ X</div> 
                <div class="widget-content" style="background: #050505; display: flex; align-items: center; justify-content: center;">
                    <span style="font-size: 55px; color: #f7f7f5; line-height: 1;">𝕏</span>
                </div>
            </a>
            <a href="#" class="floating-widget" id="archiveBtn">
                <div class="widget-tab">АРХИВ</div> 
                <div class="widget-content">
                    <div class="widget-info">
                        <span class="sub-text">База данных</span>
                        <span class="main-text">ДОСТУП</span>
                        <span class="jp-text" style="color: #666; font-size: 14px;">Требуется авторизация</span>
                    </div>
                </div>
            </a>
        </div>

        <!-- АТМОСФЕРНОЕ МОДАЛЬНОЕ ОКНО РЕДАКЦИИ (Внедрено через JS для чистоты HTML) -->
        <div class="modal-overlay" id="editorialModal">
            <div class="modal-content-box ed-modal-content">
                <span class="close-modal-btn" id="closeEditorial">&times;</span>
                <h2 style="font-family: 'Playfair Display', serif; font-size: 46px; margin-bottom: 5px;">Редакция</h2>
                <div style="font-family: 'Courier New', Courier, monospace; font-size: 14px; color: #555; margin-bottom: 25px; letter-spacing: 2px;">*** ДОСКА ПОЧЕТА ***</div>
                
                <div class="ed-chief">
                    <div class="ed-photo-wrapper">
                        <!-- Желтая корона маркером только у Такаши -->
                        <div class="marker-drawn" style="top: -35px; right: -25px; transform: rotate(15deg);">
                            <svg viewBox="0 0 100 80" width="90" height="80">
                                <path d="M10,70 L20,20 L40,50 L50,10 L60,50 L80,20 L90,70 Z" stroke="#f1c40f" stroke-width="8" stroke-linejoin="round" fill="#f1c40f" opacity="0.9" />
                                <circle cx="20" cy="15" r="5" fill="#e74c3c" />
                                <circle cx="50" cy="5" r="5" fill="#3498db" />
                                <circle cx="80" cy="15" r="5" fill="#2ecc71" />
                            </svg>
                        </div>
                        <img src="images/admin/Takash4.jpg" onerror="this.src='images/news/Pic1.jpg'" alt="Takash4">
                    </div>
                    <div class="ed-chief-name">Такаши Талантович</div>
                    <div class="ed-role">Главный редактор</div>
                </div>

                <div class="ed-grid">
                    <div class="ed-member">
                        <div class="ed-photo-wrapper">
                            <img src="images/admin/moty.jpg" onerror="this.src='images/news/Pic1.jpg'" alt="moty">
                        </div>
                        <div class="ed-name">Матвей Покрывалов</div>
                        <div class="ed-role">Спецкорреспондент</div>
                    </div>
                    <div class="ed-member">
                        <div class="ed-photo-wrapper">
                            <img src="images/admin/Steal.jpg" onerror="this.src='images/news/Pic1.jpg'" alt="Стил">
                        </div>
                        <div class="ed-name">Стиляга Свободовна</div>
                        <div class="ed-role">Отдел расследований</div>
                    </div>
                    <div class="ed-member">
                        <div class="ed-photo-wrapper">
                            <img src="images/admin/satori.jpg" onerror="this.src='images/news/Pic1.jpg'" alt="satori">
                        </div>
                        <div class="ed-name">Сатори Талантович младший</div>
                        <div class="ed-role">Главный архивариус</div>
                    </div>
                    <div class="ed-member">
                        <div class="ed-photo-wrapper">
                            <img src="images/admin/pearl.jpg" onerror="this.src='images/news/Pic1.jpg'" alt="pearl">
                        </div>
                        <div class="ed-name">Перлуха Жуковна</div>
                        <div class="ed-role">Бильдредактор</div>
                    </div>
                    <div class="ed-member">
                        <div class="ed-photo-wrapper">
                            <img src="images/admin/ivan.jpg" onerror="this.src='images/news/Pic1.jpg'" alt="ivan">
                        </div>
                        <div class="ed-name">Иван Крокодилов</div>
                        <div class="ed-role">Криминальная хроника</div>
                    </div>
                    <div class="ed-member">
                        <div class="ed-photo-wrapper">
                            <img src="images/admin/zero.jpg" onerror="this.src='images/news/Pic1.jpg'" alt="zero">
                        </div>
                        <div class="ed-name">Зерович Дедов</div>
                        <div class="ed-role">Аналитик данных</div>
                    </div>
                    <div class="ed-member">
                        <div class="ed-photo-wrapper">
                            <img src="images/admin/loda.jpg" onerror="this.src='images/news/Pic1.jpg'" alt="loda">
                        </div>
                        <div class="ed-name">Алексей Воздуханович</div>
                        <div class="ed-role">Главный верстальщик</div>
                    </div>
                    <div class="ed-member">
                        <div class="ed-photo-wrapper">
                            <img src="images/admin/tima.jpg" onerror="this.src='images/news/Pic1.jpg'" alt="tima">
                        </div>
                        <div class="ed-name">Тимофей Сукфов</div>
                        <div class="ed-role">Фотокорреспондент</div>
                    </div>
                    <div class="ed-member">
                        <div class="ed-photo-wrapper">
                            <img src="images/admin/viktor.jpg" onerror="this.src='images/news/Pic1.jpg'" alt="viktor">
                        </div>
                        <div class="ed-name">Виктор Ёбарев</div>
                        <div class="ed-role">Лит. редактор</div>
                    </div>
                    <div class="ed-member">
                        <div class="ed-photo-wrapper">
                            <img src="images/admin/gaz.jpg" onerror="this.src='images/news/Pic1.jpg'" alt="gaz">
                        </div>
                        <div class="ed-name">Газ Талантович Старший</div>
                        <div class="ed-role">Бывш. главред</div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Вставляем все виджеты и модалку Редакции в HTML
    document.body.insertAdjacentHTML('beforeend', widgetsHTML);

    setTimeout(() => {
        document.querySelectorAll('.btn-reply').forEach(btn => btn.addEventListener('click', function() { this.classList.toggle('active'); this.querySelector('.count').textContent = this.classList.contains('active') ? '6' : '5'; }));
        document.querySelectorAll('.btn-rt').forEach(btn => btn.addEventListener('click', function() { this.classList.toggle('active'); this.querySelector('.count').textContent = this.classList.contains('active') ? '286' : '285'; }));
        document.querySelectorAll('.btn-like').forEach(btn => {
            btn.addEventListener('click', function() {
                this.classList.toggle('active');
                this.querySelector('.count').textContent = this.classList.contains('active') ? '4 001' : '4 тыс.';
                this.querySelector('.icon-empty').style.display = this.classList.contains('active') ? 'none' : 'block';
                this.querySelector('.icon-filled').style.display = this.classList.contains('active') ? 'block' : 'none';
            });
        });
        document.querySelectorAll('.btn-view').forEach(btn => btn.addEventListener('click', function() { this.classList.toggle('active'); }));
        document.querySelectorAll('.btn-bm').forEach(btn => {
            btn.addEventListener('click', function() {
                this.classList.toggle('active');
                this.querySelector('.icon-empty').style.display = this.classList.contains('active') ? 'none' : 'block';
                this.querySelector('.icon-filled').style.display = this.classList.contains('active') ? 'block' : 'none';
            });
        });
        document.querySelectorAll('.btn-share').forEach(btn => btn.addEventListener('click', function() { this.classList.toggle('active'); }));

        const sendBtn = document.getElementById('sendCommentBtn'), authorInput = document.getElementById('commentAuthorInput'), textInput = document.getElementById('commentTextInput'), commentsList = document.getElementById('commentsList');
        const lbSendBtn = document.getElementById('lbSendBtn'), lbAuthorInput = document.getElementById('lbCommentAuthor'), lbTextInput = document.getElementById('lbCommentText'), lbCommentsList = document.getElementById('lbCommentsList');

        function handlePostComment(authorField, textField) {
            let authorText = authorField.value.trim() || "@гость";
            let messageText = textField.value.trim();
            if (!messageText) return;
            if (!authorText.startsWith('@')) authorText = '@' + authorText.replace(/\s+/g, '_');
            commentsData.unshift({ author: authorText, handle: authorText, text: escapeHtml(messageText), time: "только что", avatar: "", isUser: true });
            localStorage.setItem('tokyo_times_x_comments_v2', JSON.stringify(commentsData));
            if(commentsList) commentsList.innerHTML = renderComments();
            if(lbCommentsList) lbCommentsList.innerHTML = renderComments();
            textField.value = '';
        }

        if (sendBtn) sendBtn.addEventListener('click', () => handlePostComment(authorInput, textInput));
        if (lbSendBtn) lbSendBtn.addEventListener('click', () => handlePostComment(lbAuthorInput, lbTextInput));

        const lightbox = document.getElementById('imageLightbox'), lightboxImg = document.getElementById('lightboxImg'), lightboxClose = document.querySelector('.lightbox-close');
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('zoomable-img') || e.target.closest('.main-post-image')) {
                const img = e.target.tagName === 'IMG' ? e.target : e.target.querySelector('img');
                if (img) { lightbox.style.display = 'flex'; lightboxImg.src = img.src; }
            }
        });
        function closeLightbox() { lightbox.style.display = 'none'; }
        if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
        if (lightbox) lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

        // ЛОГИКА ДЛЯ МОДАЛКИ РЕДАКЦИИ (работает глобально)
        const edNavBtn = document.getElementById('editorialNavBtn');
        const edModal = document.getElementById('editorialModal');
        const closeEd = document.getElementById('closeEditorial');
        
        if (edNavBtn && edModal && closeEd) {
            edNavBtn.addEventListener('click', (e) => {
                e.preventDefault();
                edModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
            closeEd.addEventListener('click', () => {
                edModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
            edModal.addEventListener('click', (e) => {
                if (e.target === edModal) {
                    edModal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            });
        }
    }, 500);

    function escapeHtml(text) { return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

    const archiveBtn = document.getElementById('archiveBtn'), authModal = document.getElementById('authModal'), closeAuthBtn = document.getElementById('closeAuth'), loginInput = document.getElementById('authLogin'), passInput = document.getElementById('authPass'), loginBtn = document.getElementById('loginBtn');
    if (archiveBtn) archiveBtn.addEventListener('click', (e) => { e.preventDefault(); authModal.classList.add('active'); loginInput.value = ''; passInput.value = ''; loginInput.disabled = false; passInput.disabled = false; loginBtn.disabled = false; loginBtn.textContent = 'Войти'; });
    if (closeAuthBtn) closeAuthBtn.addEventListener('click', () => { authModal.classList.remove('active'); });

    function typeText(element, text, speed, callback) {
        let i = 0; element.value = ""; 
        function type() { if (i < text.length) { element.value += text.charAt(i); i++; setTimeout(type, speed); } else { if(callback) callback(); } }
        type();
    }

    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            loginBtn.disabled = true; loginInput.disabled = true; passInput.disabled = true; loginBtn.textContent = 'Обработка...';
            typeText(loginInput, "##_ROOT", 120, () => {
                setTimeout(() => { typeText(passInput, "••••••••", 120, () => {
                        setTimeout(() => { loginBtn.textContent = 'ДОСТУП РАЗРЕШЕН'; loginBtn.style.backgroundColor = '#27ae60'; setTimeout(() => { window.location.href = 'darknet/darknet.html'; }, 600); }, 400);
                    }); }, 300);
            });
        });
    }

    const twitterBtn = document.getElementById('twitterBtn'), twitterModal = document.getElementById('twitterModal'), closeTwitterBtn = document.getElementById('closeTwitter');
    if(twitterBtn) twitterBtn.addEventListener('click', (e) => { e.preventDefault(); twitterModal.classList.add('active'); });
    if(closeTwitterBtn) closeTwitterBtn.addEventListener('click', () => { twitterModal.classList.remove('active'); });

    function initWeatherAndRain() {
        const tempEl = document.getElementById('tokyo-temp');
        if (!tempEl) return;
        fetch('https://api.open-meteo.com/v1/forecast?latitude=35.6895&longitude=139.6917&current=temperature_2m,precipitation,weather_code')
            .then(res => res.json())
            .then(data => {
                if (data && data.current) {
                    const temp = Math.round(data.current.temperature_2m), precipitation = data.current.precipitation;
                    let icon = '☁️', conditionText = 'Токио';
                    if (precipitation > 0 || data.current.weather_code >= 51) { icon = '🌧️'; conditionText = 'Токио (дождь)'; startRainEffect(); } 
                    else if (data.current.weather_code === 0) { icon = '☀️'; conditionText = 'Токио'; }
                    tempEl.textContent = `${conditionText}: ${temp}°C ${icon}`;
                }
            }).catch(() => { tempEl.textContent = 'Токио: +18°C ☁️'; });
    }

    function startRainEffect() {
        if (document.getElementById('site-rain-container')) return;
        const rainContainer = document.createElement('div');
        rainContainer.id = 'site-rain-container';
        rainContainer.style.cssText = `position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; pointer-events: none; z-index: 999999; overflow: hidden;`;
        document.body.appendChild(rainContainer);
        const style = document.createElement('style');
        style.innerHTML = `@keyframes fallRain { 0% { transform: translateY(-20px); opacity: 0.7; } 100% { transform: translateY(105vh); opacity: 0.1; } } .raindrop { position: absolute; background: linear-gradient(transparent, rgba(100, 150, 255, 0.6)); width: 1.5px; height: 20px; opacity: 0.6; animation: fallRain linear infinite; } @keyframes dropSlideFade { 0% { opacity: 0; transform: scale(0.1); } 5% { opacity: 0.9; transform: scale(1); } 80% { opacity: 0.9; transform: translateY(0px); } 100% { opacity: 0; transform: translateY(15px); } } .glass-drop { position: absolute; border-radius: 40% 60% 50% 50%; background: rgba(255, 255, 255, 0.05); box-shadow: inset 0px -2px 3px rgba(255, 255, 255, 0.4), inset 0px 2px 2px rgba(0,0,0,0.2); backdrop-filter: blur(3px); pointer-events: none; animation: dropSlideFade 5s forwards; }`;
        document.head.appendChild(style);

        for (let i = 0; i < 60; i++) {
            const drop = document.createElement('div'); drop.className = 'raindrop'; drop.style.left = `${Math.random() * 100}vw`; drop.style.top = `${-20 - Math.random() * 50}px`; drop.style.animationDuration = `${0.5 + Math.random() * 0.5}s`; drop.style.animationDelay = `${Math.random() * 2}s`; rainContainer.appendChild(drop);
        }
        setInterval(() => {
            const staticDrop = document.createElement('div'); staticDrop.className = 'glass-drop'; staticDrop.style.left = `${Math.random() * 100}vw`; staticDrop.style.top = `${Math.random() * 100}vh`; const size = 5 + Math.random() * 10; staticDrop.style.width = `${size}px`; staticDrop.style.height = `${size + Math.random() * 5}px`; rainContainer.appendChild(staticDrop);
            setTimeout(() => { staticDrop.remove(); }, 4900);
        }, 300);
    }

    function updateTokyoTime() {
        const timeEl = document.getElementById('live-time');
        if(timeEl) {
            const now = new Date(), utc = now.getTime() + (now.getTimezoneOffset() * 60000), tokyoTime = new Date(utc + (3600000 * 9));
            const hours = String(tokyoTime.getHours()).padStart(2, '0'), minutes = String(tokyoTime.getMinutes()).padStart(2, '0');
            timeEl.textContent = `${hours}:${minutes}`;
        }
    }

    setInterval(updateTokyoTime, 1000); updateTokyoTime(); initWeatherAndRain();

    let secretKeys = ""; const secretWord = "qwert!"; 
    document.addEventListener('keydown', (e) => {
        if(!e.key) return; secretKeys += e.key.toLowerCase();
        if (secretKeys.length > secretWord.length) secretKeys = secretKeys.slice(-secretWord.length);
        if (secretKeys === secretWord) { localStorage.setItem('adminMode', localStorage.getItem('adminMode') !== 'true'); location.reload(); }
    });

    document.addEventListener("DOMContentLoaded", () => {
        if (localStorage.getItem('adminMode') === 'true') {
            document.body.style.borderTop = "5px solid #c0392b";
            const swapImages = () => {
                document.querySelectorAll('img').forEach(img => {
                    if (img.src.includes('images/targets/')) return;
                    if (img.src.includes('itabbase.jpg')) img.src = img.src.replace('images/news/itabbase.jpg', 'images/P0r4/Pic1.jpg');
                    else if (img.src.includes('ministr.jpg')) img.src = img.src.replace('images/news/ministr.jpg', 'images/P0r4/Pic2.jpg');
                    else if (img.src.includes('metro_ruins.jpg')) img.src = img.src.replace('images/news/metro_ruins.jpg', 'images/P0r4/Pic3.jpg');
                    else if (img.src.includes('hibana1.jpg')) img.src = img.src.replace('images/news/hibana1.jpg', 'images/P0r4/Pic4.jpg');
                    else if (img.src.includes('Xibana.jpg')) img.src = img.src.replace('images/news/Xibana.jpg', 'images/P0r4/Pic16.jpg');
                    else if (img.src.includes('X1.jpg')) img.src = img.src.replace('images/news/X1.jpg', 'images/P0r4/X1.jpg');
                });
            };
            swapImages(); const observer = new MutationObserver(swapImages); observer.observe(document.body, { childList: true, subtree: true });
        }

        const sidebar = document.querySelector('.sidebar-left');
        if (sidebar && !document.querySelector('.mobile-menu-btn')) {
            const menuBtn = document.createElement('button'); menuBtn.className = 'mobile-menu-btn'; menuBtn.innerHTML = '☰ Меню новостей';
            const overlay = document.createElement('div'); overlay.className = 'sidebar-overlay';
            const mainStory = document.querySelector('.main-story'); if (mainStory) mainStory.parentNode.insertBefore(menuBtn, mainStory);
            document.body.appendChild(overlay);
            function toggleSidebar() { sidebar.classList.toggle('sidebar-open'); overlay.classList.toggle('active'); }
            menuBtn.addEventListener('click', toggleSidebar); overlay.addEventListener('click', toggleSidebar);
        }
    });
})();