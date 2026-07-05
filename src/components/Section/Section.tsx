import styles from "./_styles/_Section.module.css";

interface SectionProps {
  children: React.ReactNode;
}

export const Section = ({ children }: SectionProps) => {
  return <section className={styles.section}>{children}</section>;
};
