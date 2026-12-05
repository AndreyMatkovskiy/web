function spinWords(text) {
  const signs = ['.', ',', '!', '?', ':', ';', '"', ')', ']', '(', '[', '{', '}'];
  const words = text.split(' ');

  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    let ending = '';

    while (signs.includes(word[word.length - 1])) {
      ending = word[word.length - 1] + ending;
      word = word.slice(0, -1);
    }

    if (word.length >= 5) {
      word = word.split('').reverse().join('');
    }

    words[i] = word + ending;
  }

  return words.join(' ');
}

console.log(spinWords('Привет от Legacy'));
console.log(spinWords('This is a test'));