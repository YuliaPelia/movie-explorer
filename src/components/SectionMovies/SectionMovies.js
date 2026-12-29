import styles from "./SectionMovies.module.css";

export default function SectionMovies({
  id,
  sectionRef,
  title,
  description,
  children,
}) {
  return (
    <section id={id} ref={sectionRef} className="section">
      <div className="container">
        <div className={styles.heading}>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
