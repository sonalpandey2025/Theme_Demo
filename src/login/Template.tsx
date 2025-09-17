import React from "react";

type TemplateProps = {
  kcContext: any;
  children: React.ReactNode;
};

const Template = ({ children }: TemplateProps) => {
  return (
    <>
        {children}
    </>
  );
};

export default Template;
