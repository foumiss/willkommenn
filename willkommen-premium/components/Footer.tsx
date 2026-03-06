export function Footer() {
  return (
    <footer className="mt-20 border-t border-black/10 bg-[#f8f5ef]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Willkommen</p>
          <h3 className="mt-3 font-serif text-3xl text-ink">Travel stories με editorial αισθητική.</h3>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Κατηγορίες</p>
          <div className="mt-4 space-y-2 text-sm text-ink/75">
            <p>Προορισμοί</p>
            <p>Γεύσεις & Τοπικές Σπεσιαλιτέ</p>
            <p>Ποτά</p>
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Deploy</p>
          <p className="mt-4 text-sm leading-7 text-ink/75">
            Έτοιμο για GitHub, Vercel και Supabase ώστε να δημοσιεύεις νέα άρθρα από το admin.
          </p>
        </div>
      </div>
    </footer>
  );
}
