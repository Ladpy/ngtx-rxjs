import { el, formatDateTime } from '../common/format';
import placeholder from './placeholder.svg';

function avatar(src, className) {
  const img = el('img', className);
  img.src = src;
  img.alt = '';
  return img;
}

function renderComment(comment) {
  const node = el('li', 'comment');
  const head = el('div', 'comment-head');
  head.append(
    el('span', 'comment-author', comment.author),
    el('span', 'comment-date', formatDateTime(comment.created, true)),
  );
  const body = el('div', 'comment-body');
  body.append(head, el('div', 'comment-content', comment.content));
  node.append(avatar(comment.avatar, 'avatar avatar-small'), body);
  return node;
}

export default function renderPost(post) {
  const node = el('article', 'post');

  const header = el('header', 'post-header');
  const info = el('div');
  info.append(
    el('div', 'post-author', post.author),
    el('div', 'post-date', formatDateTime(post.created, true)),
  );
  header.append(avatar(post.avatar, 'avatar'), info);

  const image = el('img', 'post-image');
  image.alt = post.title;
  image.addEventListener('error', () => { image.src = placeholder; }, { once: true });
  image.src = post.image || placeholder;

  const comments = el('section', 'post-comments');
  const list = el('ul', 'comments');
  if (post.comments.length) {
    post.comments.forEach((comment) => list.append(renderComment(comment)));
  } else {
    list.append(el('li', 'empty', 'No comments yet'));
  }
  comments.append(el('div', 'post-comments-title', 'Latest comments'), list);

  // "Load More" is not required to be functional
  const more = el('button', 'load-more', 'Load More');
  more.type = 'button';

  node.append(header, image, comments, more);
  return node;
}
