import { BehaviorSubject, Subject } from 'rxjs';
import { scan, distinctUntilChanged, map } from 'rxjs/operators';

// Minimal Redux-like store on top of RxJS
export default class Store {
  constructor(reducer, initialState) {
    this.actions$ = new Subject();
    this.state$ = new BehaviorSubject(initialState);
    this.actions$
      .pipe(scan(reducer, initialState))
      .subscribe(this.state$);
  }

  dispatch(action) {
    this.actions$.next(action);
  }

  select(selector) {
    return this.state$.pipe(map(selector), distinctUntilChanged());
  }
}
