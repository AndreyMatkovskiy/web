function longestCommonSubstring(words) {
  const first = words[0];

  for (let length = first.length; length >= 2; length--) {
    for (let start = 0; start + length <= first.length; start++) {
      const part = first.slice(start, start + length);

      if (words.every(word => word.includes(part))) {
        return part;
      }
    }
  }

  return '';
}

console.log(longestCommonSubstring(['цветок', 'поток', 'хлопок']));
console.log(longestCommonSubstring(['собака', 'гоночная машина', 'машина']));
console.log(longestCommonSubstring(['рыбак', 'улыбка', 'выбор']));