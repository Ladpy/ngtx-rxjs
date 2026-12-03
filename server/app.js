import express from 'express';
import cors from 'cors';
import { faker } from '@faker-js/faker';

const app = express();
app.use(cors());

const nowSeconds = () => Math.floor(Date.now() / 1000);

// ---------- Polling: GET /messages/unread ----------

function createMessage() {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  return {
    id: faker.string.uuid(),
    from: `${firstName.toLowerCase()}@${lastName.toLowerCase()}`,
    subject: `Hello from ${firstName} ${lastName}`,
    body: faker.lorem.paragraphs(2),
    received: nowSeconds(),
  };
}

app.get('/messages/unread', (req, res) => {
  // Occasionally fail to demonstrate client-side error handling
  if (Math.random() < 0.1) {
    res.status(500).json({ status: 'error', message: 'Random server error' });
    return;
  }
  const count = faker.number.int({ min: 0, max: 3 });
  res.json({
    status: 'ok',
    timestamp: nowSeconds(),
    messages: Array.from({ length: count }, createMessage),
  });
});

// ---------- Posts with comments ----------

const EMOJI = ['❤️', '👍', '🔥', '😍', '😂', '👏', '🎉', '😎', '🤩', '💯'];

function createComment(postId, postCreated) {
  return {
    id: faker.string.uuid(),
    post_id: postId,
    author_id: faker.string.uuid(),
    author: faker.person.fullName(),
    avatar: faker.image.avatar(),
    content: Array.from(
      { length: faker.number.int({ min: 1, max: 3 }) },
      () => faker.helpers.arrayElement(EMOJI),
    ).join('')
      + (Math.random() < 0.5 ? ` ${faker.lorem.sentence()}` : ''),
    created: faker.date.between({ from: postCreated, to: Date.now() }).getTime(),
  };
}

function createPost() {
  const id = faker.string.uuid();
  const created = faker.date.recent({ days: 3 }).getTime();
  return {
    id,
    author_id: faker.string.uuid(),
    title: faker.lorem.sentence(),
    author: faker.person.fullName(),
    avatar: faker.image.avatar(),
    image: `https://picsum.photos/seed/${id}/600/300`,
    created,
    comments: Array.from(
      { length: faker.number.int({ min: 0, max: 6 }) },
      () => createComment(id, created),
    ),
  };
}

const posts = Array.from({ length: 15 }, createPost);
const byCreatedDesc = (a, b) => b.created - a.created;

app.get('/posts/latest', (req, res) => {
  const data = [...posts]
    .sort(byCreatedDesc)
    .slice(0, 10)
    .map(({ comments, ...post }) => post); // eslint-disable-line no-unused-vars
  res.json({ status: 'ok', data });
});

app.get('/posts/:id/comments/latest', (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  if (!post) {
    res.status(404).json({ status: 'error', message: 'Post not found' });
    return;
  }
  res.json({
    status: 'ok',
    data: [...post.comments].sort(byCreatedDesc).slice(0, 3),
  });
});

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    endpoints: ['/messages/unread', '/posts/latest', '/posts/:id/comments/latest'],
  });
});

export default app;
