import { forkJoin, of } from 'rxjs';
import { ajax } from 'rxjs/ajax';
import { map, switchMap, catchError } from 'rxjs/operators';

function latestComments$(baseUrl, postId) {
  return ajax.getJSON(`${baseUrl}/posts/${postId}/comments/latest`).pipe(
    map((response) => response.data || []),
    catchError(() => of([])),
  );
}

// Loads latest posts, then loads comments for every post in parallel
// and emits a single array of posts with a `comments` field.
export function postsWithComments$(baseUrl) {
  return ajax.getJSON(`${baseUrl}/posts/latest`).pipe(
    map((response) => response.data || []),
    switchMap((posts) => {
      if (!posts.length) return of([]);
      return forkJoin(posts.map((post) => latestComments$(baseUrl, post.id).pipe(
        map((comments) => ({ ...post, comments })),
      )));
    }),
  );
}
