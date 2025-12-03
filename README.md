# React + DaisyUI

This template provides a minimal setup to get React working in Vite with DaisyUI

## What we use

- React
- [DaisyUI](https://daisyui.com/components/button/)

## Get started

```
// Install packages
npm install

// Run the development server
npm run dev
```

# Notes

### Why we use <form> instead of just a button with onClick:

1.  A <form> gives us the onSubmit event. This lets us handle all submission logic in one place.

2.  HTML validation (required, email, min, etc.) ONLY works when inputs are inside a <form>. Without a form, the browser will NOT show “Please fill out this field”.

3.  Pressing ENTER inside any input automatically submits the form. This does NOT work with a normal <button onClick>.

4.  A <form> is semantic HTML — it tells the browser that these inputs belong together as one unit.

5.  Screen readers and accessibility tools understand forms. Buttons alone do not communicate the same meaning.

6.  <form> prevents us from having to manually detect Enter key, manually validate, and manually group data. React + <form> = cleaner logic.

### What does StrictMode do?

- StrictMode = React’s “warning mode.”
- It checks your code for mistakes while you’re coding.
