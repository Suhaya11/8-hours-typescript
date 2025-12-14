import { ReactNode } from "react";

interface listProps<T> {
  render: (item: T) => ReactNode;
  items: T[];
}

const List = <T,>({ render, items }: listProps<T>) => {
  return (
    <div>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{render(item)}</li>
        ))}
      </ul>
    </div>
  );
};

export default List;
