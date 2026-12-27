// Sol üstteki karşılama. Not her saat başı değişir; haftanın her günü farklıdır
// ve haftaya aynı gün, aynı saatte aynı not çıkar.
const Greeting = (() => {
  // [başlangıç saati, bitiş saati, notlar]. Her listede 11 not var.
  const PERIODS = [
    [0, 5, [
      'Uyuyamıyorsun sanırım?', 'Kafan mı dolu?', 'İşler bitmedi mi?',
      'Aklında dönüp duran bir şey mi var?', 'Bu saatte ne düşündürüyor seni?',
      'Gece sessizliği iyi mi geldi, ağır mı?', 'Yazsan biraz hafifler mi?',
      'Yarına kalabilecek bir şeyle mi uğraşıyorsun?', 'Gün sana yetmedi mi?',
      'Kendinle baş başa kalmak nasıl?', 'Buradaysan bir şeyler birikmiş olabilir.',
    ]],
    [5, 9, [
      'Güne nasıl uyandın?', 'Bugün aklındaki ilk şey ne?', 'Erken saatlerin tadı ayrı.',
      'Bir bardak suyla başlamaya ne dersin?', 'Bugün kendinden ne bekliyorsun?',
      'Acele etmeden başlayabilirsin.', 'Bugün tek bir şey bitse, hangisi olsun?',
      'Rüyandan aklında bir şey kaldı mı?', 'Kahvaltı için zaman ayırabildin mi?',
      'Sabahın sana iyi gelen yanı ne?', 'Yeni gün, temiz sayfa.',
    ]],
    [9, 12, [
      'En zor işi şimdi aradan çıkarabilir misin?', 'Günün nasıl gidiyor?',
      'Odaklanabiliyor musun?', 'Küçük bir adım da ilerlemedir.',
      'Su içmeyi atlama.', 'Listende bugün gerçekten önemli olan hangisi?',
      'Bir şeyi ertelemek üzere misin?', 'Omuzlarını bir gevşet.',
      'Başladığın işte neredesin?', 'Her şey aynı anda bitmek zorunda değil.',
      'Şu an neye ihtiyacın var?',
    ]],
    [12, 18, [
      'Öğle arası verebildin mi?', 'Enerjin nasıl?', 'Biraz hava almak iyi gelebilir.',
      'Bugün seni güldüren bir şey oldu mu?', 'Yorulduysan kısa bir mola hak ettin.',
      'Kalan işler gözünde mi büyüyor?', 'Şimdiye kadar yaptıklarını yazdın mı?',
      'Bir çay ya da kahve molası?', 'Sırada ne var?',
      'Kendine bugün nasıl davranıyorsun?', 'Yarım kalanlar yarın da yapılabilir.',
    ]],
    [18, 22, [
      'Günün nasıl geçti?', 'Bugünden aklında ne kaldı?', 'Kendine ayıracak vaktin var mı?',
      'Bugün neyi iyi yaptın?', 'İş ve dersi zihninde de kapatabildin mi?',
      'Birine haber vermek iyi gelir mi?', 'Akşam için sakin bir şey seç.',
      'Seni yoran neydi?', 'Bir sayfa kitap ya da bir bölüm dizi?',
      'Yapamadıkların için kendine yüklenme.', 'Bugüne tek kelime versen ne olurdu?',
    ]],
    [22, 24, [
      'Gün kapanırken içinde ne var?', 'Zihnin hâlâ çalışıyor mu?',
      'Yarın için aklında kalanı not al, sonra bırak.', 'Bugün seni en çok ne düşündürdü?',
      'Ekrana biraz ara vermek ister misin?', 'Kendine söylemek istediğin bir şey var mı?',
      'Bitmeyen işler yarın da orada olacak.', 'Bugün teşekkür ettiğin bir şey oldu mu?',
      'Yorgun musun, yoksa sadece dalgın mı?', 'İçinde kalan bir konuşma mı var?',
      'Bu gece nasıl dinlenmek istersin?',
    ]],
  ];

  function render() {
    const now = new Date();
    const h = now.getHours();
    const weekday = (now.getDay() + 6) % 7; // 0 = pazartesi
    const [start, end, notes] = PERIODS.find(([s, e]) => h >= s && h < e);
    const title = h < 5 ? 'İyi geceler' : h < 12 ? 'Günaydın' : h < 18 ? 'İyi günler' : h < 22 ? 'İyi akşamlar' : 'İyi geceler';
    document.getElementById('greeting').textContent = title;
    document.getElementById('greeting-note').textContent = notes[(weekday * (end - start) + h - start) % notes.length];
  }

  return { render };
})();
