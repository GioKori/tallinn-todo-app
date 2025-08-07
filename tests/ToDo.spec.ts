import { expect, test } from "@playwright/test";
import {DefaultPage} from "../page/DefaultPage";

const todoList = ["Item 1", "Item 2", "Item 3"];
let mainPage: DefaultPage;

test.describe("Todo App Functionality", () => {
  test.beforeEach(async ({ page }) => {
    mainPage = new DefaultPage(page, todoList);
    await mainPage.navigate();
  });

  test("Create Yo Do items", async () => {
    await mainPage.addTodoItems();
    for (let i = 0; i < todoList.length; i++) {
      await expect(mainPage.getTodoItemLabel(i)).toBeVisible();
      await expect(mainPage.getTodoItemToggle(i)).toBeVisible();
    }
  });

  test("Verify item count matches created todos", async () => {
    await mainPage.addTodoItems();
    await expect(mainPage.todoCount).toContainText(`${todoList.length} item`);
    await mainPage.assertItemCount(3);
  });

  test("Mark second item as completed", async () => {
    await mainPage.addTodoItems();
    await mainPage.getTodoItemToggle(1).click();
    await expect(mainPage.getTodoItemContainer(1)).toHaveClass("completed");
  });

  test("Complete second item and delete it", async () => {
    await mainPage.addTodoItems();
    await mainPage.getTodoItemToggle(1).click();
    await mainPage.getTodoItemContainer(1).hover();
    await mainPage.deleteButton.click();
    await mainPage.assertItemCount(2);
  });

  test("Clear completed items", async () => {
    await mainPage.addTodoItems();
    await mainPage.getTodoItemToggle(1).click();
    await mainPage.clearCompleted.click();
    await mainPage.assertItemCount(2);
  });

  test("Filter completed items", async () => {
    await mainPage.addTodoItems();
    await mainPage.getTodoItemToggle(1).click();
    await mainPage.completed.click();
    await mainPage.assertItemCount(1);
  });

  test("Filter active items", async () => {
    await mainPage.addTodoItems();
    await mainPage.getTodoItemToggle(1).click();
    await mainPage.activeButton.click();
    await mainPage.assertItemCount(2);
  });

  test("Show all items", async () => {
    await mainPage.addTodoItems();
    await mainPage.getTodoItemToggle(1).click();
    await mainPage.allButton.click();
    await mainPage.assertItemCount(3);
  });

  test("Edit second item text", async () => {
    await mainPage.addTodoItems();
    await mainPage.getTodoItemLabel(1).dblclick();
    await mainPage.textEditor.fill("new Item");
    await mainPage.textEditor.press("Enter");
    const updated = mainPage.todoItemLabel.filter({ hasText: "new Item" });
    await expect(updated).toHaveText("new Item");
  });
});
