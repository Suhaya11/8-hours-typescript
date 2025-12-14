interface headerProps {
  title: string;
}

function Header({ title }: headerProps) {
  return <div>{title}</div>;
}

export default Header;
