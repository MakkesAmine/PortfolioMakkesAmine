/** Copies the address, for those who write from another program. */
export function mail(): void {
  const button = document.querySelector<HTMLButtonElement>('.copy');
  if (!button) return;
  const label = button.textContent!, said = button.parentElement!.querySelector('[role="status"]')!;
  let timer = 0;
  button.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(button.dataset.text!); } catch {
      // No access to the clipboard: the address is selected, ready to be copied by hand
      const link = button.parentElement!.querySelector('a')!;
      getSelection()?.selectAllChildren(link);
      return;
    }
    button.textContent = said.textContent = button.dataset.done!;
    button.classList.add('done');
    clearTimeout(timer);
    timer = window.setTimeout(() => { button.textContent = label; said.textContent = ''; button.classList.remove('done'); }, 2200);
  });
}
