import { ReactNode } from "react";

type sectionProps = {
  title?: string;
  children: ReactNode;
};

const Section = ({ title = "Second title", children }: sectionProps) => {
  return (
    <div>
      <h3>{title}</h3>
      <h4>{children}</h4>
    </div>
  );
};

export default Section;
