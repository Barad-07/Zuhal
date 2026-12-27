/* ==========================================================================
   i18n.js — تبديل اللغة (English / العربية)
   - الزر في الهيدر يحفظ اللغة ويعيد تحميل الصفحة بها.
   - لإضافة أو تعديل نص: عدّل القاموس DICT أدناه.
     * نص ثابت في HTML: أضف data-i18n="المفتاح" على العنصر.
     * نص يُبنى من JS: استخدم T('المفتاح').
   - ترجمة المشاريع: داخل كل مشروع في projects.js أضف ar:{ t, r, d, client }.
   ========================================================================== */
(function () {
  'use strict';

  var DICT = {
    en: {
      'skip': 'Skip to selected work', 'skipProjects': 'Skip to projects',
      'nav.work': 'Work', 'nav.about': 'About', 'nav.services': 'Services', 'nav.contact': 'Contact',
      'menu': 'Menu', 'close': 'Close', 'localTime': 'Local time', 'open': 'Open for bookings',
      'work.title': 'Selected work', 'viewAll': 'View all projects',
      'm.web': 'Websites', 'm.motion': 'Motion', 'm.systems': 'Systems', 'm.tools': 'Web tools',
      'about.title': 'About',
      'about.text': 'Need a website or a system for your business? E-commerce? a portfolio? Or maybe a website for your studio? Whatever your idea is Let\'s turn it into something real.',
      'about.note': 'Based in the Gulf and working with law firms, local businesses and studios anywhere. Previously a lot of spreadsheets and front desks, now pixels.',
      'svc.title': 'Capabilities',
      'svc1': 'Web design & development', 'svc1p': 'Editorial sites on WordPress and Elementor, or hand-coded when the brief calls for it. Fast, accessible and easy for clients to edit.',
      'svc2': 'Motion graphics', 'svc2p': 'Titles, product loops and social cuts. From storyboard to final render, with 3D where it adds depth.',
      'svc3': 'Interaction systems', 'svc3p': 'Scroll stories, cursor states and animated components, delivered as reusable pieces your team can maintain.',
      'svc4': 'Web tools', 'svc4p': 'Small utilities such as PDF tools, calculators and forms. Deployed, branded and localised for a niche audience.',
      'contact.title': 'Have a project in mind?', 'elsewhere': 'Elsewhere',
      'rights': '© 2026 Zuhal. All rights reserved.', 'top': 'Back to top', 'home': 'Back to home',
      'next': 'Next project', 'project': 'Project {i} of {n}',
      'role': 'Role', 'year': 'Year', 'client': 'Client', 'tools': 'Tools',
      'visit': 'Visit the live site', 'prev': 'Previous image', 'nextImg': 'Next image', 'viewer': 'Image viewer',
      'allProjects': 'All projects', 'to': 'to', 'view': 'view', 'drag': 'drag',
      'title': 'Zuhal — Designer & Developer', 'titleAll': 'All projects — Zuhal'
    },
    ar: {
      'skip': 'تخطَّ إلى الأعمال المختارة', 'skipProjects': 'تخطَّ إلى المشاريع',
      'nav.home': 'الرئيسية','nav.work': 'الأعمال', 'nav.about': 'نبذة', 'nav.services': 'الخدمات', 'nav.contact': 'تواصل',
      'menu': 'القائمة', 'close': 'إغلاق', 'localTime': 'التوقيت المحلي', 'open': 'متاح لاستقبال الحجوزات',
      'work.title': 'أعمال مختارة', 'viewAll': 'عرض كل المشاريع',
      'm.web': 'مواقع', 'm.motion': 'موشن', 'm.systems': 'أنظمة', 'm.tools': 'أدوات ويب',
      'about.title': 'نبذة',
      'about.text': 'تحتاج موقع إلكتروني أو نظام خاص لبزنسك؟ متجر إلكتروني؟ بورتفوليو؟ أو يمكن موقع لاستوديوك؟ مهما كانت فكرتك، خلّنا نحولها لشيء حقيقي.',
      'about.note': 'مقرّي في الخليج، وأعمل مع مكاتب المحاماة والأعمال المحلية والاستوديوهات في أي مكان. سابقًا جداول بيانات ومكاتب استقبال كثيرة، والآن بكسلات.',
      'svc.title': 'القدرات',
      'svc1': 'تصميم وتطوير المواقع', 'svc1p': 'مواقع تحريرية على WordPress وElementor، أو مكتوبة بالكود يدويًا عندما يتطلب المشروع ذلك. سريعة وسهلة الوصول وبسيطة التعديل على العميل.',
      'svc2': 'موشن جرافيك', 'svc2p': 'عناوين ولقطات للمنتجات ومقاطع لوسائل التواصل. من الستوري بورد إلى الريندر النهائي، مع ثلاثي الأبعاد حيث يضيف عمقًا.',
      'svc3': 'أنظمة التفاعل', 'svc3p': 'قصص تفاعلية مع التمرير وحالات المؤشر ومكوّنات متحركة، تُسلَّم كقطع قابلة لإعادة الاستخدام يستطيع فريقك صيانتها.',
      'svc4': 'أدوات الويب', 'svc4p': 'أدوات صغيرة مثل أدوات PDF والحاسبات والنماذج. منشورة وبهوية خاصة ومعرّبة لجمهور محدد.',
      'contact.title': 'عندك مشروع في بالك؟', 'elsewhere': 'في أماكن أخرى',
      'rights': '© 2026 Zuhal. جميع الحقوق محفوظة.', 'top': 'العودة للأعلى', 'home': 'العودة للرئيسية',
      'next': 'المشروع التالي', 'project': 'مشروع {i} من {n}',
      'role': 'الدور', 'year': 'السنة', 'client': 'العميل', 'tools': 'الأدوات',
      'visit': 'زيارة الموقع', 'prev': 'الصورة السابقة', 'nextImg': 'الصورة التالية', 'viewer': 'عارض الصور',
      'allProjects': 'كل المشاريع', 'to': 'إلى', 'view': 'عرض', 'drag': 'اسحب',
      'title': 'Zuhal — تصميم وتطوير', 'titleAll': 'كل المشاريع — Zuhal'
    }
  };

  /* ---------- الحالة المحفوظة ---------- */
  var lang = 'en';
  try { lang = localStorage.getItem('zlang') || ''; } catch (e) { }
  if (!lang && /zlang=ar/.test(window.name)) lang = 'ar';   // احتياطي إذا التخزين محجوب
  if (lang !== 'ar') lang = 'en';

  var skip = false;
  try { skip = sessionStorage.getItem('zskip') === '1'; sessionStorage.removeItem('zskip'); } catch (e) { }

  window.LANG = lang;
  window.ZSKIP = skip;   // يتخطى شاشة التحميل عند تبديل اللغة

  window.T = function (k, vars) {
    var s = (DICT[lang] && DICT[lang][k]) || DICT.en[k] || k;
    if (vars) for (var v in vars) s = s.replace('{' + v + '}', vars[v]);
    return s;
  };

  /* حقل مترجم من مشروع: WL(w,'r') */
  window.WL = function (w, f) {
    return (lang === 'ar' && w.ar && w.ar[f] != null) ? w.ar[f] : w[f];
  };

  /* ---------- تطبيق اللغة على الصفحة ---------- */
  var root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';

  if (lang === 'ar') {
    document.title = /projects/i.test(location.pathname) || document.getElementById('all')
      ? T('titleAll') : T('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = T(el.getAttribute('data-i18n'));
    });
  }

  /* ---------- زر اللغة ---------- */
  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.textContent = lang === 'ar' ? 'E' : 'ع';
    btn.setAttribute('lang', lang === 'ar' ? 'en' : 'ar');
    btn.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    btn.addEventListener('click', function () {
      var next = lang === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem('zlang', next); } catch (e) { }
      window.name = 'zlang=' + next;
      try { sessionStorage.setItem('zskip', '1'); } catch (e) { }
      location.reload();
    });
  });
})();
