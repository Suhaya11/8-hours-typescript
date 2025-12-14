interface item {
  id: string;
  item: string;
  checked: boolean;
}

export default class ListItem implements item {
  //   id: string;
  //   item: string;
  //   checked: boolean;
  constructor(
    private _id: string = "",
    private _item: string = "",
    private _checked: boolean = false
  ) {}
  get id(): string {
    return this._id;
  }
  set id(id: string) {
    this._id = id;
  }
  get item(): string {
    return this._item;
  }
  set item(item: string) {
    this._item = item;
  }
  get checked(): boolean {
    return this._checked;
  }
  set checked(checkedValue: boolean) {
    this._checked = checkedValue;
  }
  //   public set getDAta(id: string, item: string, cheacked: boolean) {
  //     id = this._id;
  //     item = this._item;
  //     cheacked = this.checked;
  //   }
}

// const item1 = new ListItem("001", "Graduation clothes", false);
// item1.checked = true;
// console.log(item1.item);
// console.log(item1);
