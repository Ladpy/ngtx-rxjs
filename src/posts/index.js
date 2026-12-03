import '../common/base.css';
import './posts.css';
import { postsWithComments$ } from './api';
import renderPost from './renderPost';
import { el } from '../common/format';

const app = document.getElementById('app');
const status = el('p', 'empty', 'Loading...');
const list = el('div', 'posts');
app.append(status, list);

// subscribe receives posts already merged with their comments
postsWithComments$(API_URL).subscribe({
  next: (posts) => {
    status.textContent = posts.length ? '' : 'No posts';
    posts.forEach((post) => list.append(renderPost(post)));
  },
  error: () => {
    status.textContent = 'Failed to load posts';
  },
});
