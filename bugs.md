# Bug Report - Knock Knock Joke Generator

## Issue
The application displays the wellness message ("Time to take a break! Resume the fun tomorrow 😊") immediately after the 3rd joke is requested, without displaying the joke itself.

## Root Cause
In `frontend/src/App.jsx`, the state `wellnessMessage` is set to `true` in the `incrementJokeCount` function as soon as the count reaches 3:

```javascript
  const incrementJokeCount = () => {
    const newCount = jokeCount + 1;
    setJokeCount(newCount);
    sessionStorage.setItem('jokeCount', newCount);
    if (newCount >= 3) {
      setWellnessMessage(true);
    }
  };
```

In the render section of `App.jsx`, the UI is conditionally rendered based on `wellnessMessage`:

```jsx
      <main className="glass-card">
        {wellnessMessage ? (
          <div className="wellness-container">
             <p className="headline-md">Time to take a break! Resume the fun tomorrow 😊</p>
          </div>
        ) : (
          <>
            {/* Input, Buttons, and Joke Display are here */}
          </>
        )}
      </main>
```

When `incrementJokeCount` is called after the 3rd joke is successfully fetched, `wellnessMessage` becomes `true`. This causes the component to re-render and enter the first branch of the condition, which *only* displays the wellness message and removes everything else from the DOM, including the `joke-display` containing the 3rd joke.

## Proposed Fix
Modify the render logic in `App.jsx` to keep the `joke-display` visible even when `wellnessMessage` is true, or only replace the input controls with the wellness message while keeping the joke display outside the condition.
