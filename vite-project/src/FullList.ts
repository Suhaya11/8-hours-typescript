import ListItem from "./ListItem";
import RenderList from "./templates/ListTemplate";
interface List {
  Load(): void;
  list: ListItem[];
  save(): void;
  clearList(): void;
  removeItem(id: string): void;
  addItem(item: ListItem): void;
}

export default class FullList implements List {
  static instance: FullList = new FullList();

  private constructor(private _list: ListItem[] = []) {}
  get list(): ListItem[] {
    return this._list;
  }
  save(): void {
    localStorage.setItem("myList", JSON.stringify(this._list));
  }
  Load(): void {
    const storedItems: string | null = localStorage.getItem("myList");
    if (typeof storedItems !== "string") return;
    const persedItems: { _id: string; _item: string; _checked: boolean }[] =
      JSON.parse(storedItems);
    persedItems.forEach((item) => {
      const newCreateditems = new ListItem(item._id, item._item, item._checked);
      FullList.instance.addItem(newCreateditems);
    });
  }

  clearList(): void {
    this._list = [];
    this.save();
  }
  removeItem(id: string): void {
    const updatedLIst: ListItem[] = this._list.filter((item) => item.id != id);
    this._list = updatedLIst;
    this.save();
  }
  addItem(item: ListItem): void {
    this._list.push(item);
    this.save();
  }
}
