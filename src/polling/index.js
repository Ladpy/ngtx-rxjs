import '../common/base.css';
import './polling.css';
import MessagesWidget from './MessagesWidget';
import { unreadMessages$ } from './api';

const widget = new MessagesWidget(document.getElementById('app'));

unreadMessages$(`${API_URL}/messages/unread`, 5000)
  .subscribe((messages) => widget.addMessages(messages));
