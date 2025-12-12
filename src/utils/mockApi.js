export const mockSearchApi = (query) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        ['apple', 'banana', 'grape', 'orange', 'mango', 'pear'].filter((item) =>
          item.includes(query.toLowerCase())
        )
      );
    }, 500); // simulate network
  });
};
