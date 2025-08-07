import {expect, Locator, Page} from "@playwright/test";

export class DefaultPage {
    readonly page: Page;
    readonly textInput: Locator;
    readonly todoCount: Locator;
    readonly todoItemLabel: Locator;
    readonly deleteButton: Locator;
    readonly clearCompleted: Locator;
    readonly completed: Locator;
    readonly activeButton: Locator;
    readonly allButton: Locator;
    readonly textEditor: Locator;
    readonly todoItems: string[];

    constructor(page: Page, todoItems: string[] = []) {
        this.page = page;
        this.todoItems = todoItems;
        this.textInput = page.getByTestId("text-input");
        this.todoCount = page.locator(".todo-count");
        this.todoItemLabel = page.getByTestId("todo-item-label");
        this.deleteButton = page.getByRole("button", { name: "×" });
        this.clearCompleted = page.getByRole("button", { name: "Clear completed" });
        this.completed = page.getByRole("link", { name: "Completed" });
        this.activeButton = page.getByRole("link", { name: "Active" });
        this.allButton = page.getByRole("link", { name: "All" });
        this.textEditor = page.getByTestId("todo-list").getByTestId("text-input");
    }

    async navigate() {
        await this.page.goto("https://todo-app.tallinn-learning.ee");
    }

    async addTodoItems() {
        for (const item of this.todoItems) {
            await this.textInput.fill(item);
            await this.textInput.press("Enter");
        }
    }

    getTodoItemLabel = (index: number) =>
        this.page.getByTestId("todo-item-label").filter({ hasText: this.todoItems[index] });

    getTodoItemToggle = (index: number) =>
        this.page.getByRole("listitem").filter({ hasText: this.todoItems[index] }).getByTestId("todo-item-toggle");

    getTodoItemContainer = (index: number) =>
        this.page.getByTestId("todo-item").filter({ hasText: this.todoItems[index] });

    async assertItemCount(expected: number) {
        const count = await this.todoItemLabel.count();
        expect(count).toBe(expected);
    }
}
