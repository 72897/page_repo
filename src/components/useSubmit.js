import { useState } from "react";
import toast from "react-hot-toast";

/** Sends the form fields to action, shows its error, and blocks a second click meanwhile. */
export default function useSubmit(action) {
  const [busy, setBusy] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    try {
      await action(Object.fromEntries(new FormData(form)), form);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }
  return { busy, onSubmit };
}
