let nextId = 1;
const tasks = (list) => list.map(([name, done]) => ({ id: nextId++, name, done }));

export default {
  projects: [
    {
      id: 1,
      name: 'REST Backend',
      tasks: tasks([
        ['Database schema', true],
        ['Auth endpoints', true],
        ['Users API', false],
        ['Orders API', false],
        ['Swagger docs', false],
      ]),
    },
    {
      id: 2,
      name: 'Frontend',
      tasks: tasks([
        ['Project setup', true],
        ['Login page', false],
        ['Registration page', false],
        ['Profile page', false],
        ['Catalog', false],
        ['Cart', false],
        ['Checkout', false],
        ['Orders history', false],
        ['Notifications', false],
        ['Responsive layout', false],
      ]),
    },
    {
      id: 3,
      name: 'Android App',
      tasks: tasks([
        ['Project setup', true],
        ['Login screen', false],
        ['Catalog screen', false],
        ['Cart screen', false],
        ['Push Notifications', false],
        ['Google Pay Support', false],
        ['I18n', false],
        ['Google Play Publication', false],
      ]),
    },
    {
      id: 4,
      name: 'iOS App',
      tasks: tasks([
        ['Push Notifications', true],
        ['Apple Pay Support', false],
        ['I18n', false],
        ['AppStore Publication', false],
      ]),
    },
  ],
};
