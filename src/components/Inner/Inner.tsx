import styles from "./_styles/_Inner.module.css";

interface InnerProps {
  children: React.ReactNode;
}

export const Inner = ({ children }: InnerProps) => {
  return <div className={styles.inner}>{children}</div>;
};
