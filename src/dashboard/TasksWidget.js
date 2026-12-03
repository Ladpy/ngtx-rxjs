import { BehaviorSubject, combineLatest } from 'rxjs';
import { el } from '../common/format';
import { toggleTask } from './reducer';

// Shows tasks of the selected project and toggles them. Knows only about the Store.
export default class TasksWidget {
  constructor(container, store) {
    this.store = store;
    this.selectedId$ = new BehaviorSubject(null);
    this.menuOpen = false;

    this.root = el('section', 'widget tasks');
    this.root.append(el('h2', 'title', 'Tasks'));
    this.box = el('div', 'box');
    this.root.append(this.box);
    container.append(this.root);

    this.root.addEventListener('click', (e) => this.onClick(e));
    this.onDocumentClick = (e) => {
      if (this.menuOpen && !this.root.contains(e.target)) this.toggleMenu(false);
    };
    document.addEventListener('click', this.onDocumentClick);

    this.subscription = combineLatest([
      store.select((state) => state.projects),
      this.selectedId$,
    ]).subscribe(([projects, selectedId]) => {
      const project = projects.find((p) => p.id === selectedId) || projects[projects.length - 1];
      this.render(projects, project);
    });
  }

  onClick(e) {
    const option = e.target.closest('[data-project-id]');
    if (option) {
      this.menuOpen = false;
      this.selectedId$.next(Number(option.dataset.projectId));
      return;
    }
    if (e.target.closest('.project-current, .project-menu-title')) {
      this.toggleMenu(!this.menuOpen);
      return;
    }
    const task = e.target.closest('[data-task-id]');
    if (task && this.project) {
      this.store.dispatch(toggleTask(this.project.id, Number(task.dataset.taskId)));
    }
  }

  toggleMenu(open) {
    this.menuOpen = open;
    this.box.querySelector('.project-menu').classList.toggle('open', open);
  }

  render(projects, project) {
    this.project = project;

    const header = el('div', 'row project-select');
    header.append('Project: ');
    const current = el('button', 'project-current', project ? project.name : '—');
    current.type = 'button';
    header.append(current);

    const menu = el('div', `project-menu${this.menuOpen ? ' open' : ''}`);
    const menuTitle = el('div', 'project-menu-title', 'Project: ');
    menuTitle.append(el('span', 'project-current-label', project ? project.name : '—'));
    menu.append(menuTitle);
    projects.filter((p) => p !== project).forEach((p) => {
      const item = el('button', 'project-option', p.name);
      item.type = 'button';
      item.dataset.projectId = p.id;
      menu.append(item);
    });
    header.append(menu);

    const rows = (project ? project.tasks : []).map((task) => {
      const row = el('label', `row task${task.done ? ' done' : ''}`);
      row.dataset.taskId = task.id;
      const check = el('span', 'checkbox', task.done ? '✔' : '');
      row.append(check, el('span', 'task-name', task.name));
      return row;
    });

    this.box.replaceChildren(header, ...rows);
  }

  destroy() {
    this.subscription.unsubscribe();
    document.removeEventListener('click', this.onDocumentClick);
    this.root.remove();
  }
}
