import styles from './glass.module.css'

/** Fills its positioned parent with a sheet of clear glass. */
export function Glass({ tone }: { tone?: 'light' }) {
  return <span className={styles.lens} data-tone={tone} aria-hidden />
}
