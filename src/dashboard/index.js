import '../common/base.css';
import './dashboard.css';
import Store from './Store';
import reducer from './reducer';
import initialState from './data';
import StatsWidget from './StatsWidget';
import TasksWidget from './TasksWidget';
import { el } from '../common/format';

const store = new Store(reducer, initialState);

const layout = el('div', 'dashboard');
document.getElementById('app').append(layout);

// Widgets know nothing about each other: each one only gets the store
new StatsWidget(layout, store);
new TasksWidget(layout, store);
