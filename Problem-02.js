function onlyCharacter(str) {
  if (typeof str !== "string") {
    return "Invalid";
  }
  const withoutSpace = str.split(" ").join("");
  const result = withoutSpace.toUpperCase();
  return result;
}
