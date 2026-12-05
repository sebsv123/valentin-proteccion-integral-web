import styles from '@/components/editorial-pilot/pilot.module.css';
/** Restrict printing to the result explicitly chosen by the reader. */
export function printPilotResult(element: HTMLElement | null) {
  if (!element) return;
  element.setAttribute('data-pilot-print', '');
  document.body.classList.add(styles.printRoot);
  try {
    window.print();
  } finally {
    document.body.classList.remove(styles.printRoot);
    element.removeAttribute('data-pilot-print');
  }
}
