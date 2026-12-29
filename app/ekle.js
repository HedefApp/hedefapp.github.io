// iPhone ve iPad'de tarayıcıdan gelene önce "ana ekrana ekle" sayfasını gösterir; diğer durumda uygulamayı açar.
// Neden: Safari ile ana ekrandaki uygulamanın kayıtları ayrıdır ve Safari yedi gün uğranmayan sitenin kaydını siler.
// Menü adları Apple'ın o dildeki yardım sayfalarından alındı (support.apple.com, "Turn a website into an app").
{
    const TEXT = {
        en: {
            name: 'English', titlePhone: 'Add it to your iPhone', titlePad: 'Add it to your iPad', titleOther: 'Add it to your iPhone or iPad',
            lead: 'Four steps put HedefApp on your Home Screen. From then on it opens like any app.',
            other: ['Open this page in Safari on your iPhone or iPad', 'The address is hedefapp.github.io/app'],
            inApp: ['Open this page in Safari first', 'You are inside another app right now, and it may not offer this menu.'],
            copy: 'Copy the address', copied: 'Copied',
            steps: [['Tap Share', 'It is by the address bar, or inside the ••• button.'], ['Choose Add to Home Screen', 'Scroll down the list to find it.'],
                ['Keep Open as Web App on', 'Older iOS versions skip this step.'], ['Tap Add', 'The HedefApp icon is now on your Home Screen. Open it from there.']],
            stuck: 'If it was not added',
            help: [['Add to Home Screen is not in the list', 'Scroll to the very bottom of the list, tap Edit Actions, then tap Add to Home Screen.'],
                ['The icon opens a Safari tab', 'Delete the icon and add it again. This time turn on Open as Web App in step 3.'],
                ['I came from Instagram, WhatsApp or another app', 'Copy the address with the button below and paste it into Safari.'],
                ['I already entered goals in the browser', 'In the browser, go to Settings and tap Back up. Then open the app on your Home Screen, go to Settings and tap Restore a backup.']],
            know: 'The web version is lighter', knowText: 'Reminder notifications and automatic Google Drive backup work only in the Android app, which gives you the best experience. Your goals are stored on this device, so back up from Settings now and then.',
            open: 'Use it in the browser', openNote: 'Goals you enter in the browser do not move to the Home Screen app by themselves.',
        },
        tr: {
            name: 'Türkçe', titlePhone: 'iPhone’una ekle', titlePad: 'iPad’ine ekle', titleOther: 'iPhone ya da iPad’ine ekle',
            lead: 'HedefApp dört adımda ana ekranına gelir. Sonra diğer uygulamalar gibi açılır.',
            other: ['Bu sayfayı iPhone ya da iPad’inde Safari ile aç', 'Adres: hedefapp.github.io/app'],
            inApp: ['Önce bu sayfayı Safari’de aç', 'Şu an başka bir uygulamanın içindesin, bu menü orada çıkmayabilir.'],
            copy: 'Adresi kopyala', copied: 'Kopyalandı',
            steps: [['Paylaş’a dokun', 'Adres çubuğunun yanında ya da ••• düğmesinin içinde.'], ['Ana Ekrana Ekle’yi seç', 'Görmek için listeyi aşağı kaydır.'],
                ['Web Uygulaması Olarak Aç açık kalsın', 'Eski iOS sürümlerinde bu adım çıkmaz.'], ['Ekle’ye dokun', 'HedefApp simgesi artık ana ekranında. Uygulamayı oradan aç.']],
            stuck: 'Eklenmediyse',
            help: [['Listede Ana Ekrana Ekle yok', 'Listenin en altına in, Eylemleri Düzenle’ye dokun, sonra Ana Ekrana Ekle’ye dokun.'],
                ['Simge Safari’de sekme açıyor', 'Simgeyi sil ve yeniden ekle. Bu kez 3. adımda Web Uygulaması Olarak Aç’ı aç.'],
                ['Instagram, WhatsApp gibi bir uygulamadan geldim', 'Aşağıdaki düğmeyle adresi kopyala, Safari’ye yapıştır.'],
                ['Hedeflerimi tarayıcıda girmiştim', 'Tarayıcıda Ayarlar’a gir, Yedek al’a dokun. Sonra ana ekrandaki uygulamayı aç, Ayarlar’dan Yedeği geri yükle’ye dokun.']],
            know: 'Bu, web sürümü', knowText: 'Hatırlatma bildirimleri ve otomatik Google Drive yedeği yalnızca Android uygulamasında çalışır, en iyi deneyim orada. Hedeflerin bu cihazda saklanır, arada bir Ayarlar’dan yedek al.',
            open: 'Tarayıcıda kullan', openNote: 'Tarayıcıda girdiğin hedefler ana ekrandaki uygulamaya kendiliğinden geçmez.',
        },
        zh: {
            name: '中文', titlePhone: '添加到你的 iPhone', titlePad: '添加到你的 iPad', titleOther: '添加到 iPhone 或 iPad',
            lead: '四步就能把 HedefApp 放到主屏幕，之后像普通 App 一样打开。',
            other: ['请在 iPhone 或 iPad 的 Safari 中打开本页', '网址：hedefapp.github.io/app'],
            inApp: ['请先在 Safari 中打开本页', '你现在在另一个 App 里，那里可能没有这个菜单。'],
            copy: '拷贝网址', copied: '已拷贝',
            steps: [['轻点“共享”', '在地址栏旁边，或在 ••• 按钮里。'], ['选择“添加到主屏幕”', '向下滚动列表就能看到。'],
                ['保持“作为网页 App 打开”开启', '较旧的 iOS 没有这一步。'], ['轻点“添加”', 'HedefApp 图标已在主屏幕上，以后从那里打开。']],
            stuck: '如果没有添加成功',
            help: [['列表里没有“添加到主屏幕”', '滚动到列表最底部，轻点“编辑操作”，再轻点“添加到主屏幕”。'],
                ['图标打开的是 Safari 标签页', '删除图标后重新添加，这次在第 3 步打开“作为网页 App 打开”。'],
                ['我是从微信、Instagram 等 App 进来的', '用下面的按钮拷贝网址，粘贴到 Safari 中打开。'],
                ['我已经在浏览器里录入了目标', '在浏览器中进入“设置”，轻点“备份”。然后打开主屏幕上的 App，在“设置”中恢复备份。']],
            know: '这是网页版', knowText: '提醒通知和 Google 云端硬盘自动备份只有 Android 应用支持，那里的体验最完整。目标保存在这台设备上，请不时在“设置”中备份。',
            open: '在浏览器中使用', openNote: '在浏览器里录入的目标不会自动转到主屏幕上的 App。',
        },
        ja: {
            name: '日本語', titlePhone: 'iPhone に追加', titlePad: 'iPad に追加', titleOther: 'iPhone や iPad に追加',
            lead: '4つの手順で HedefApp がホーム画面に入ります。あとは普通のアプリのように開けます。',
            other: ['iPhone か iPad の Safari でこのページを開いてください', 'アドレス：hedefapp.github.io/app'],
            inApp: ['まず Safari でこのページを開いてください', '今は別のアプリの中なので、このメニューが出ないことがあります。'],
            copy: 'アドレスをコピー', copied: 'コピーしました',
            steps: [['「共有」をタップ', 'アドレスバーの横、または ••• ボタンの中にあります。'], ['「ホーム画面に追加」を選ぶ', 'リストを下にスクロールすると見つかります。'],
                ['「ウェブアプリとして開く」はオンのまま', '古い iOS ではこの手順は出ません。'], ['「追加」をタップ', 'ホーム画面に HedefApp のアイコンができました。そこから開いてください。']],
            stuck: '追加できなかったとき',
            help: [['リストに「ホーム画面に追加」がない', 'リストの一番下で「アクションを編集」をタップし、「ホーム画面に追加」をタップします。'],
                ['アイコンから Safari のタブが開く', 'アイコンを削除して追加し直し、手順3で「ウェブアプリとして開く」をオンにしてください。'],
                ['LINE や Instagram などのアプリから来た', '下のボタンでアドレスをコピーして、Safari に貼り付けてください。'],
                ['先にブラウザで目標を入力した', 'ブラウザの設定でバックアップし、ホーム画面のアプリの設定から復元してください。']],
            know: 'これはウェブ版です', knowText: 'リマインダー通知と Google ドライブへの自動バックアップは Android アプリだけで使えます。すべての機能が使えるのは Android アプリです。目標はこの端末に保存されるので、ときどき設定からバックアップしてください。',
            open: 'ブラウザで使う', openNote: 'ブラウザで入力した目標は、ホーム画面のアプリに自動では移りません。',
        },
        ko: {
            name: '한국어', titlePhone: 'iPhone에 추가하기', titlePad: 'iPad에 추가하기', titleOther: 'iPhone이나 iPad에 추가하기',
            lead: '네 단계면 HedefApp이 홈 화면에 들어와요. 그다음부터는 다른 앱처럼 열려요.',
            other: ['iPhone이나 iPad의 Safari에서 이 페이지를 여세요', '주소: hedefapp.github.io/app'],
            inApp: ['먼저 Safari에서 이 페이지를 여세요', '지금은 다른 앱 안이라 이 메뉴가 나오지 않을 수 있어요.'],
            copy: '주소 복사', copied: '복사했어요',
            steps: [['공유를 탭하세요', '주소 막대 옆이나 ••• 버튼 안에 있어요.'], ['홈 화면에 추가를 고르세요', '목록을 아래로 내리면 보여요.'],
                ['웹 앱으로 열기는 켜 두세요', '예전 iOS에서는 이 단계가 나오지 않아요.'], ['추가를 탭하세요', '이제 홈 화면에 HedefApp 아이콘이 있어요. 거기서 여세요.']],
            stuck: '추가되지 않았다면',
            help: [['목록에 홈 화면에 추가가 없어요', '목록 맨 아래에서 동작 편집을 탭한 다음 홈 화면에 추가를 탭하세요.'],
                ['아이콘을 누르면 Safari 탭이 열려요', '아이콘을 지우고 다시 추가하세요. 이번에는 3단계에서 웹 앱으로 열기를 켜세요.'],
                ['카카오톡이나 Instagram 같은 앱에서 왔어요', '아래 버튼으로 주소를 복사해 Safari에 붙여 넣으세요.'],
                ['브라우저에서 이미 목표를 입력했어요', '브라우저의 설정에서 백업한 다음, 홈 화면 앱의 설정에서 백업을 복원하세요.']],
            know: '웹 버전이에요', knowText: '알림과 Google Drive 자동 백업은 Android 앱에서만 돼요. 모든 기능은 Android 앱에 있어요. 목표는 이 기기에 저장되니 가끔 설정에서 백업하세요.',
            open: '브라우저에서 사용하기', openNote: '브라우저에서 입력한 목표는 홈 화면 앱으로 저절로 옮겨지지 않아요.',
        },
    };
    const ICONS = ['<path d="M12 15V3m0 0L8 7m4-4 4 4M7 11H5v10h14V11h-2"/>', '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8m-4-4h8"/>',
        '<rect x="1.5" y="6" width="21" height="12" rx="6"/><circle cx="16.5" cy="12" r="2.5"/>', '<path d="m5 12.5 5 5L20 7"/>'];

    const store = (area, key, value) => { try { if (value === undefined) return area().getItem(key); area().setItem(key, value); } catch { /* depolama kapalı */ } return null; };
    const local = () => localStorage;
    const session = () => sessionStorage;
    const ua = navigator.userAgent;
    const pad = /iPad/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const apple = pad || /iP(hone|od)/.test(ua);
    const installed = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
    // Uygulama içi tarayıcıların çoğunda "Safari/" ya da "Version/" bulunmaz
    const inApp = apple && !/Safari\//.test(ua) || /FBAN|FBAV|Instagram|Line\/|MicroMessenger/.test(ua);

    const start = () => {
        document.body.className = 'app';
        document.getElementById('ekle')?.remove();
        // Sitede seçilen dil, uygulamanın ilk açılışında da geçerli olsun
        const chosen = store(local, 'dil');
        if (Object.hasOwn(TEXT, chosen ?? '') && !store(local, 'app_language') && !store(local, 'goaltracker_v2')) store(local, 'app_language', chosen);
        document.body.append(Object.assign(document.createElement('script'), { src: window.APP_JS }));
        navigator.storage?.persist?.().catch(() => {});
        if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
    };

    const guide = () => {
        const asked = new URLSearchParams(location.search).get('lang');
        let lang = [asked, store(local, 'dil'), ...(navigator.languages ?? []).map((l) => l.slice(0, 2))].find((l) => Object.hasOwn(TEXT, l ?? '')) ?? 'en';
        const main = document.body.appendChild(Object.assign(document.createElement('main'), { id: 'ekle' }));
        document.body.className = 'ekle';
        const draw = () => {
            const t = TEXT[lang];
            const first = !apple ? t.other : inApp ? t.inApp : null;
            document.documentElement.lang = lang;
            // Metinlerin hepsi yukarıdaki sabit tablodan gelir
            main.innerHTML = `
<header><a href="../"><img src="icon-180.png" alt="" width="44" height="44">HedefApp</a>
<select aria-label="Language">${Object.entries(TEXT).map(([k, v]) => `<option value="${k}"${k === lang ? ' selected' : ''}>${v.name}</option>`).join('')}</select></header>
<h1>${!apple ? t.titleOther : pad ? t.titlePad : t.titlePhone}</h1><p>${t.lead}</p>
${first ? `<div class="once"><b>${first[0]}</b>${first[1]}<br><button class="kopya">${t.copy}</button></div>` : ''}
<ol>${t.steps.map(([b, s], i) => `<li><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[i]}</svg><div><b>${i + 1}. ${b}</b><span>${s}</span></div></li>`).join('')}</ol>
<div class="once"><b>${t.know}</b>${t.knowText}</div>
<h2>${t.stuck}</h2>${t.help.map(([q, a], i) => `<details><summary>${q}</summary><p>${a}</p>${i === 2 ? `<button class="kopya">${t.copy}</button>` : ''}</details>`).join('')}
<button class="ac">${t.open}</button><p class="alt">${t.openNote}</p>`;
            main.querySelector('select').onchange = (e) => { lang = e.target.value; store(local, 'dil', lang); draw(); };
            main.querySelector('.ac').onclick = () => { store(session, 'tarayicida', '1'); store(local, 'dil', lang); history.replaceState(null, '', './'); scrollTo(0, 0); start(); };
            for (const copy of main.querySelectorAll('.kopya')) copy.onclick = async () => {
                try { await navigator.clipboard.writeText('https://hedefapp.github.io/app/'); copy.textContent = t.copied; } catch { prompt(t.copy, 'https://hedefapp.github.io/app/'); }
            };
        };
        draw();
    };

    if (!installed && (location.hash === '#ekle' || (apple && !store(session, 'tarayicida')))) guide();
    else start();
}
