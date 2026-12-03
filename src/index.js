import './common/base.css';
import { el } from './common/format';

const app = document.getElementById('app');
app.append(el('h1', 'title', 'RxJS homework'));

const list = el('ul');
[
  ['polling.html', 'Polling — входящие сообщения (interval + ajax)'],
  ['posts.html', 'Posts with comments — посты с комментариями'],
  ['dashboard.html', 'Project Management Dashboard — Store на RxJS'],
].forEach(([href, text]) => {
  const li = el('li');
  const a = el('a', '', text);
  a.href = href;
  li.append(a);
  list.append(li);
});
app.append(list);
