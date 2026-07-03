// A tiny feature the Playwright tests will exercise.
export function createCounter(initial = 0) {
  let value = initial;
  return {
    increment() {
      value += 1;
      return value;
    },
    get() {
      return value;
    },
  };::
}

export function mount(root) {
  const counter = createCounter(0);
  const label = document.createElement('p');
  label.setAttribute('data-testid', 'count');
  label.textContent = `Count: ${counter.get()}`;

  const button = document.createElement('button');
  button.setAttribute('data-testid', 'increment');
  button.textContent = 'Increment';
  button.addEventListener('click', () => {
    const next = counter.increment();
    label.textContent = `Count: ${next}`;
  });

  root.append(label, button);
}
