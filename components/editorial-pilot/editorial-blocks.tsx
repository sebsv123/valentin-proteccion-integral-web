import styles from './pilot.module.css';
/** Only render reviewed, permissioned evidence. No mock testimonials in a customer story. */
export type VerifiedStory = {
  quote: string;
  attribution: string;
  evidenceReference: string;
  permissionReviewed: boolean;
  translation?: boolean;
};
export function VerifiedTestimony({
  story,
  locale,
}: {
  story: VerifiedStory;
  locale: 'es' | 'en';
}) {
  if (!story.permissionReviewed || !story.evidenceReference) return null;
  return (
    <blockquote className={styles.testimony}>
      <p>{story.quote}</p>
      <footer>
        {story.attribution}
        {story.translation
          ? locale === 'es'
            ? ' · traducción revisada'
            : ' · reviewed translation'
          : ''}
      </footer>
    </blockquote>
  );
}
export function EvidenceTable({
  title,
  headers,
  rows,
}: {
  title: string;
  headers: string[];
  rows: string[][];
}) {
  return (
    <section>
      <h3>{title}</h3>
      <div
        className={styles.tableWrap}
        role="region"
        aria-label={title}
        tabIndex={0}
      >
        <table>
          <thead>
            <tr>
              {headers.map((text) => (
                <th key={text} scope="col">
                  {text}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]}>
                {row.map((text, index) =>
                  index === 0 ? (
                    <th key={index} scope="row">
                      {text}
                    </th>
                  ) : (
                    <td key={index}>{text}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
