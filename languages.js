const languageRows={
 en:'English|Set sail|Sea chart|Sound|Language|Back|Resume|Try again|Next port|Home port',
 tr:'Türkçe|Denize açıl|Seyir haritası|Ses|Dil|Geri|Devam|Tekrar dene|Sonraki liman|Ana liman',
 es:'Español|Zarpar|Carta náutica|Sonido|Idioma|Atrás|Continuar|Reintentar|Siguiente puerto|Puerto base',
 hi:'हिन्दी|यात्रा शुरू|समुद्री नक्शा|ध्वनि|भाषा|वापस|जारी रखें|फिर प्रयास करें|अगला बंदरगाह|मुख्य बंदरगाह',
 pt:'Português|Zarpar|Carta náutica|Som|Idioma|Voltar|Continuar|Tentar de novo|Próximo porto|Porto inicial',
 fil:'Filipino|Maglayag|Mapa ng dagat|Tunog|Wika|Bumalik|Magpatuloy|Subukan muli|Susunod na daungan|Daungan',
 id:'Bahasa Indonesia|Berlayar|Peta laut|Suara|Bahasa|Kembali|Lanjut|Coba lagi|Pelabuhan berikut|Pelabuhan asal',
 af:'Afrikaans|Vaar uit|Seekaart|Klank|Taal|Terug|Hervat|Probeer weer|Volgende hawe|Tuishawe',
 ru:'Русский|В путь|Морская карта|Звук|Язык|Назад|Продолжить|Повторить|Следующий порт|Родная гавань',
 ko:'한국어|출항|항해 지도|소리|언어|뒤로|계속|다시 시도|다음 항구|모항',
 ms:'Bahasa Melayu|Belayar|Carta laut|Bunyi|Bahasa|Kembali|Sambung|Cuba lagi|Pelabuhan seterusnya|Pelabuhan asal',
 it:'Italiano|Salpa|Carta nautica|Audio|Lingua|Indietro|Riprendi|Riprova|Prossimo porto|Porto iniziale',
 de:'Deutsch|Ablegen|Seekarte|Ton|Sprache|Zurück|Fortsetzen|Erneut versuchen|Nächster Hafen|Heimathafen',
 el:'Ελληνικά|Απόπλους|Ναυτικός χάρτης|Ήχος|Γλώσσα|Πίσω|Συνέχεια|Ξανά|Επόμενο λιμάνι|Αρχικό λιμάνι',
 fr:'Français|Appareiller|Carte marine|Son|Langue|Retour|Reprendre|Réessayer|Port suivant|Port principal',
 ar:'العربية|أبحر|خريطة بحرية|الصوت|اللغة|رجوع|متابعة|حاول مجدداً|الميناء التالي|الميناء الرئيسي',
 ur:'اردو|سفر شروع کریں|سمندری نقشہ|آواز|زبان|واپس|جاری رکھیں|دوبارہ کوشش|اگلی بندرگاہ|مرکزی بندرگاہ'
};
const languagesByCode=Object.fromEntries(Object.entries(languageRows).map(([k,v])=>[k,v.split('|')]));
function translate(code,key){const i=languagesByCode.en.indexOf(key==='Chart'?'Sea chart':key);return languagesByCode[code]?.[i]||key}
