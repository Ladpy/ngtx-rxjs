import { map } from 'rxjs/operators';
import { el } from '../common/format';

// Shows the number of open tasks per project. Knows only about the Store.
export default class StatsWidget {
  constructor(container, store) {
    this.root = el('section', 'widget stats');
    this.root.append(el('h2', 'title', 'Stats'));
    this.table = el('div', 'box');
    this.root.append(this.table);
    container.append(this.root);

    this.subscription = store.select((state) => state.projects)
      .pipe(map((projects) => projects.map(({ id, name, tasks }) => ({
        id,
        name,
        open: tasks.filter((task) => !task.done).length,
      }))))
      .subscribe((stats) => this.render(stats));
  }

  render(stats) {
    const head = el('div', 'row row-head');
    head.append(el('span', 'row-name', 'Project'), el('span', 'row-value', 'Open'));
    const rows = stats.map(({ name, open }) => {
      const row = el('div', 'row');
      const value = el('span', 'row-value');
      value.append(el('span', 'badge', String(open)));
      row.append(el('span', 'row-name', name), value);
      return row;
    });
    this.table.replaceChildren(head, ...rows);
  }

  destroy() {
    this.subscription.unsubscribe();
    this.root.remove();
  }
}
