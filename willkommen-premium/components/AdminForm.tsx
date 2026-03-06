'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { submitPost } from '@/app/admin/actions';

const initialState = { ok: false, message: '' };

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-full bg-ink px-6 py-3 text-sm uppercase tracking-[0.2em] text-white transition hover:opacity-90 disabled:opacity-50"
    >
      {pending ? 'Αποστολή...' : 'Δημοσίευση άρθρου'}
    </button>
  );
}

export function AdminForm() {
  const [state, formAction] = useFormState(submitPost, initialState);

  return (
    <form action={formAction} className="grid gap-5 rounded-[30px] border border-black/10 bg-white p-7 shadow-soft">
      <div className="grid gap-5 md:grid-cols-2">
        <input name="title" placeholder="Τίτλος" className="rounded-2xl border border-black/10 px-4 py-4 outline-none" />
        <input name="location" placeholder="Τοποθεσία" className="rounded-2xl border border-black/10 px-4 py-4 outline-none" />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <select name="category" className="rounded-2xl border border-black/10 px-4 py-4 outline-none">
          <option value="">Επίλεξε κατηγορία</option>
          <option value="Προορισμοί">Προορισμοί</option>
          <option value="Γεύσεις & Τοπικές Σπεσιαλιτέ">Γεύσεις & Τοπικές Σπεσιαλιτέ</option>
          <option value="Ποτά">Ποτά</option>
        </select>
        <input name="image" placeholder="URL εικόνας" className="rounded-2xl border border-black/10 px-4 py-4 outline-none" />
      </div>
      <textarea name="excerpt" rows={3} placeholder="Σύντομο excerpt" className="rounded-2xl border border-black/10 px-4 py-4 outline-none" />
      <textarea name="content" rows={10} placeholder="Πλήρες κείμενο άρθρου" className="rounded-2xl border border-black/10 px-4 py-4 outline-none" />
      <label className="flex items-center gap-3 text-sm text-ink/75">
        <input type="checkbox" name="featured" className="size-4" />
        Βάλε το ως featured
      </label>
      <div className="flex items-center justify-between gap-4">
        <p className={`text-sm ${state.ok ? 'text-green-700' : 'text-rose-700'}`}>{state.message}</p>
        <SubmitButton />
      </div>
    </form>
  );
}
