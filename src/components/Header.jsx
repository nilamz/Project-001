export function Header({ children, level = 1, size = "md", color = "default" }) {
  const Tag = `h${level}`;

  const sizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
    xl: "text-5xl",
  };

  const colors = {
    default: "text-gray-900 dark:text-gray-100",
    primary: "text-blue-600 dark:text-blue-400",
    secondary: "text-gray-500 dark:text-gray-400",
    accent: "text-purple-600 dark:text-purple-400",
    success: "text-green-600 dark:text-green-400",
    danger: "text-red-600 dark:text-red-400",
  };

  return (
    <Tag className={`font-bold leading-tight tracking-tight ${sizes[size]} ${colors[color]}`}>
      {children}
    </Tag>
  );
}
