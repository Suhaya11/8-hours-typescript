import "../public/style.css";
import FullList from "./FullList";
import ListItem from "./ListItem";
import RenderList from "./templates/ListTemplate";
const initApp = (): void => {
  const fullList: FullList = FullList.instance;
  const renderList = RenderList.listRender;
  const itemEntryForm = document.getElementById(
    "itemEntryForm"
  ) as HTMLInputElement;
  itemEntryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const newItem = document.getElementById("newItem") as HTMLInputElement;
    const newEntry = newItem.value.trim();
    // console.log(newEntry);

    const addItem = document.getElementById("addItem") as HTMLButtonElement;
    if (!newEntry.length) return;
    const itemId: number = fullList.list.length
      ? parseInt(fullList.list[fullList.list.length - 1].id) + 1
      : 1;

    const newItemAdd = new ListItem(itemId.toString(), newEntry);

    fullList.addItem(newItemAdd);

    // console.log("from new item added ", newItemAdd);

    renderList.render(fullList);
    // console.log(fullList.list);
  });

  const clearItemsButton = document.getElementById(
    "clearItemsButton"
  ) as HTMLButtonElement;
  clearItemsButton.addEventListener("click", () => {
    fullList.clearList();
    renderList.clear();
  });
  fullList.Load();
  renderList.render(fullList);
};
document.addEventListener("DOMContentLoaded", initApp);
