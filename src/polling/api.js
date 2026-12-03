import { interval, of } from 'rxjs';
import { ajax } from 'rxjs/ajax';
import {
  startWith, switchMap, map, catchError, filter,
} from 'rxjs/operators';

// Periodically polls the server for unread messages.
// Any error (server unavailable, non-200 response) is converted
// into an empty list, i.e. treated as "no new messages".
export function unreadMessages$(url, period = 5000) {
  return interval(period).pipe(
    startWith(-1),
    switchMap(() => ajax.getJSON(url).pipe(
      map((response) => (response && Array.isArray(response.messages) ? response.messages : [])),
      catchError(() => of([])),
    )),
    filter((messages) => messages.length > 0),
  );
}
