import { el, formatDateTime, truncate } from '../common/format';

export default class MessagesWidget {
  constructor(container) {
    this.root = el('section', 'messages');
    this.root.append(el('h2', 'title', 'Incoming'));
    this.table = el('table', 'messages-table');
    this.tbody = el('tbody');
    this.table.append(this.tbody);
    this.root.append(this.table);
    container.append(this.root);
  }

  // New messages go on top; previous ones are kept
  addMessages(messages) {
    [...messages]
      .sort((a, b) => a.received - b.received)
      .forEach((message) => this.tbody.prepend(MessagesWidget.renderRow(message)));
  }

  static renderRow({ from, subject, received }) {
    const tr = el('tr', 'message');
    const subjectCell = el('td', 'message-subject', truncate(subject, 15));
    subjectCell.title = subject;
    tr.append(
      el('td', 'message-from', from),
      subjectCell,
      el('td', 'message-received', formatDateTime(received)),
    );
    return tr;
  }
}
