import styles from "./SectionMovies.module.css";

export default function SectionMovies({
  id,
  sectionRef,
  icon,
  title,
  description,
  divided = false,
  children,
}) {
  return (
    <section id={id} ref={sectionRef} className={divided ? "" : "section"}>
      <div className={`container ${divided ? styles.divided : ""}`}>
        <div className={styles.heading}>
          <h2>
            {icon && (
              <span className={styles.icon} aria-hidden="true">
                {icon}
              </span>
            )}
            {title}
          </h2>
          {description && <p>{description}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
