import {useState} from 'react'
import {supabase} from "../utils/supabase.js";
import Dialog from "./Dialog.jsx";

function PrintBillsDialog({month, monthLabel, count, savedNote, onClose, onPrint}) {
  const [note, setNote] = useState(savedNote);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  async function print(e) {
    e.preventDefault();
    const trimmed = note.trim();
    // An unchanged note skips the write, so bills still print offline
    if (trimmed !== savedNote) {
      setSaving(true);
      const {error} = await supabase.from('monthly_rents').update({note: trimmed || null}).eq('month', month);
      setSaving(false);
      if (error) {
        setError(`Couldn't save the note: ${error.message}`);
        return;
      }
    }
    onPrint(trimmed);
  }

  return (
    <Dialog title={`Print ${monthLabel} bills`} subtitle={`${count} bill(s)`} onClose={onClose}>
      <form onSubmit={print}>
        <label>
          Note (optional, printed on every bill)
          <input value={note} onChange={e => setNote(e.target.value)} autoFocus/>
        </label>
        {error && <p className="dialog-error">{error}</p>}
        <div className="dialog-actions">
          <button type="button" className="secondary" onClick={onClose}>Cancel</button>
          <button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Print'}</button>
        </div>
      </form>
    </Dialog>
  );
}

export default PrintBillsDialog
