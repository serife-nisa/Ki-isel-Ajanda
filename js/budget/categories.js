// Hazır kategoriler. Renk kategoriye bağlıdır, sıralama değişse de aynı kalır.
const CATEGORIES = {
  expense: [
    { id: 'market', name: 'Market', color: 'var(--cat-1)' },
    { id: 'food', name: 'Yeme-içme', color: 'var(--cat-2)' },
    { id: 'transport', name: 'Ulaşım', color: 'var(--cat-3)' },
    { id: 'bills', name: 'Kira ve fatura', color: 'var(--cat-4)' },
    { id: 'shopping', name: 'Alışveriş', color: 'var(--cat-5)' },
    { id: 'health', name: 'Sağlık', color: 'var(--cat-6)' },
    { id: 'fun', name: 'Eğlence', color: 'var(--cat-7)' },
    { id: 'other', name: 'Diğer', color: 'var(--muted)' },
  ],
  income: [
    { id: 'salary', name: 'Maaş' },
    { id: 'extra', name: 'Ek iş' },
    { id: 'allowance', name: 'Harçlık' },
    { id: 'gift', name: 'Hediye' },
    { id: 'investment', name: 'Yatırım' },
    { id: 'savings', name: 'Elimdeki para' },
    { id: 'other', name: 'Diğer' },
  ],
};
