const heading = document.querySelector<HTMLHeadingElement>("#app");

if (heading === null) {
  throw new Error("Could not find the #app heading.");
}

heading.textContent = "TypeScript is working!";
