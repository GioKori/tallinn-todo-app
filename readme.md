# ✅ Todo App Test Suite

This project contains automated end-to-end tests for the [Todo App](https://todo-app.tallinn-learning.ee), built using [Playwright](https://playwright.dev). It follows the **Page Object Model (POM)** for maintainability and clarity.

## 🚀 Getting Started

### 1. Install dependencies

Make sure you have Node.js installed, then run:

```bash
  npm install playwright@latest
```
### 2. Run the tests
````bash
  npx playwright test
````
or
````bash
  npx playwright test "ToDo.spec.ts"
````

npx playwright test "ToDo.spec.ts"
## 🧪 Test Coverage
The suite includes tests for:

| Feature                | Description                                      |
|------------------------|--------------------------------------------------|
| ✅ Create items        | Adds multiple todos and verifies their presence   |
| ✅ Item count          | Verifies count matches number of created items    |
| ✅ Mark as completed   | Toggles completion status of a todo               |
| ✅ Delete completed    | Deletes a completed item                          |
| ✅ Clear completed     | Removes all completed items                       |
| ✅ Filter: Completed   | Shows only completed items                        |
| ✅ Filter: Active      | Shows only active items                           |
| ✅ Filter: All         | Shows all items regardless of status              |
| ✅ Edit item           | Edits a todo item via double-click                |


## 🧠 Design Highlights
- Page Object Model: All selectors and actions are abstracted into DefaultPage.ts.
- Reusable Helpers: Assertions for visibility and item count are modular.
- Robust Filtering Tests: Verifies both presence and absence of items after filtering.
## 🛠 Tech Stack
- Playwright
- TypeScript
- Node.js
## 📌 Notes

- The app under test is hosted at: todo-app.tallinn-learning.ee
- Tests assume the app uses data-testid attributes for key elements.
- You can customize the todoList array in todo.spec.ts to test different inputs.
