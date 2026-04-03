import { Header } from "./Header";

export default {
  title: "Components/Header",
  component: Header,
  argTypes: {
    level: {
      control: { type: "select" },
      options: [1, 2, 3, 4, 5, 6],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "xl"],
    },
    color: {
      control: "select",
      options: ["default", "primary", "secondary", "accent", "success", "danger"],
    },
    children: { control: "text" },
  },
  args: {
    children: "The quick brown fox",
  },
};

// --- Size variants ---

export const Small = {
  args:{
    size:"sm",
    color:"primary"
  },
};

export const Medium = {
  args: { size: "md" },
};

export const Large = {
  args: { size: "lg" },
};

export const ExtraLarge = {
  args: { size: "xl" },
};

// --- Color variants ---

export const Default = {
  args: { color: "default" },
};

export const Primary = {
  args: { color: "primary" },
};

export const Secondary = {
  args: { color: "secondary" },
};

export const Accent = {
  args: { color: "accent" },
};

export const Success = {
  args: { color: "success" },
};

export const Danger = {
  args: { color: "danger" },
};

// --- Combined variants ---

export const LargePrimary = {
  args: { size: "lg", color: "primary" },
};

export const SmallAccent = {
  args: { size: "sm", color: "accent" },
};

export const ExtraLargeDanger = {
  args: { size: "xl", color: "danger" },
};

// --- Heading levels ---

export const HeadingLevel2 = {
  args: { level: 2, size: "lg", color: "default", children: "Section Title (h2)" },
};

export const HeadingLevel3 = {
  args: { level: 3, size: "md", color: "secondary", children: "Subsection Title (h3)" },
};
