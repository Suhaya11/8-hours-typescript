import FullList from "../FullList";
export interface List {
  ul: HTMLUListElement;
  clear(): void;
  render(list: FullList): void;
}
export default class RenderList implements List {
  ul: HTMLUListElement;
  static listRender = new RenderList();
  private constructor() {
    this.ul = document.querySelector("#listItems") as HTMLUListElement;
  }

  clear() {
    this.ul.innerHTML = "";
  }
  render(list: FullList): void {
    this.clear();

    list.list.forEach((item) => {
      if (!item.item.trim().length) return;
      const li = document.createElement("li") as HTMLLIElement;
      li.classList.add("item");
      const checbox = document.createElement("input") as HTMLInputElement;
      checbox.type = "checkbox";
      checbox.id = item.id;
      checbox.checked = item.checked;
      checbox.addEventListener("change", () => {
        list.save();
      });
      li.append(checbox);
      const label = document.createElement("label") as HTMLLabelElement;
      label.htmlFor = item.id;
      label.textContent = item.item;
      // console.log(item);
      li.append(label);
      const button = document.createElement("button") as HTMLButtonElement;
      button.classList.add("button");
      button.innerText = "X";
      button.addEventListener("click", () => {
        list.removeItem(item.id);
        this.render(list);
      });
      li.append(button);
      this.ul.append(li);
    });
  }
}
