import { AdminForm } from '@/components/AdminForm';

export default function AdminPage() {
  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[0.9fr,1.1fr]">
      <div className="rounded-[30px] bg-[#10131a] p-8 text-white">
        <p className="text-xs uppercase tracking-[0.32em] text-[#f1ddbb]">Admin / CMS</p>
        <h1 className="mt-4 font-serif text-4xl">Ανέβασε νέο άρθρο χωρίς να πειράζεις κώδικα.</h1>
        <p className="mt-5 text-sm leading-8 text-white/78">
          Η φόρμα γράφει άρθρα στο Supabase. Αν δεν έχουν μπει env vars, η σελίδα θα ανοίγει αλλά η δημοσίευση δεν θα ολοκληρώνεται μέχρι να συνδέσεις τη βάση.
        </p>
      </div>
      <AdminForm />
    </section>
  );
}
