# Angular State Management Practice

This is my practice project where I have implemented different ways to handle data in Angular. The main goal was to understand the difference between **NgRx** (Redux pattern) and **BehaviorSubject** (Service approach).

##  What is inside this project?

### 1. Counter App (Using NgRx)
I created a simple counter to learn how global state works.
* **Logic:** Used Actions to trigger events and Reducers to update the state.
* **Why:** To understand how data flows in a Redux-based architecture.

### 2. Data Sharing (Using BehaviorSubject)
This example shows how to pass data between two components that are not parent-child (Sibling communication).
* **Sender Component:** Takes user input.
* **Receiver Component:** Automatically shows the data without button clicks.
* **Logic:** Used a shared Service with `BehaviorSubject`.

### 3. Real-time Search (RxJS Operators)
I implemented a search box that filters a list while typing.
* **Optimization:** Used `debounceTime` (300ms) to avoid calling the logic on every single keystroke.
* **Logic:** Used `distinctUntilChanged` to prevent duplicate searches.


### 4. Route Guards (Security & Authentication)
I implemented a security feature to protect specific pages (like an Admin Dashboard).
* **Feature:** Created a "Fake Login" system.
* **Logic:** Used Angular's `CanActivate` Route Guard.
    * If the user is **Logged In** → They can open the Admin Page.
    * If the user is **Guest** → Access is blocked, and they get an alert.
* **Why:** To understand how to restrict access to sensitive pages in Angular.
---

##  How to Run Locally

If you want to check the code on your system:

1.  **Clone the repo:**
    ```bash
    git clone [https://github.com/ashoukkavle/AngularStateManagement.git](https://github.com/ashoukkavle/AngularStateManagement.git)
    ```

2.  **Install packages:**
    ```bash
    npm install
    ```

3.  **Start the server:**
    ```bash
    ng serve
    ```
    Then open `http://localhost:4200/` in your browser.

---

###  Note
This project helps in understanding when to use a proper State Management library (like NgRx) versus a simple Service-based approach.
