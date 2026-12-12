/* @ds-bundle: {"format":4,"namespace":"Spinefit","components":[{"name":"Button"},{"name":"TextField"},{"name":"ChoiceCards"},{"name":"SlotPicker"},{"name":"Steps"},{"name":"PriceTable"},{"name":"BookingBar"},{"name":"Badge"},{"name":"LeadRow"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  function omit(obj, keys) { var o = {}; for (var k in obj) { if (Object.prototype.hasOwnProperty.call(obj, k) && keys.indexOf(k) < 0) o[k] = obj[k]; } return o; }

  var ICONS = {
    chat: 'M4 12a8 8 0 1 1 3.4 6.5L4 20l1.4-3.3A7.9 7.9 0 0 1 4 12z',
    phone: 'M6.6 3.5h2.6l1.3 4-1.9 1.3a11 11 0 0 0 6.6 6.6l1.3-1.9 4 1.3v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z',
    alert: 'M12 8v5M12 16.5v.01M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    clock: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z'
  };
  function Icon(props) {
    return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false' }, h('path', { d: ICONS[props.name] }));
  }

  function Button(props) {
    var variant = props.variant || 'primary', size = props.size || 'md';
    var rest = omit(props, ['variant', 'size', 'icon', 'loading', 'fullWidth', 'className', 'children', 'href', 'label']);
    var iconOnly = props.icon && !props.children;
    var cls = cx('sf-btn', 'sf-btn-' + variant, size !== 'md' && 'sf-btn-' + size, props.fullWidth && 'sf-btn-full', iconOnly && 'sf-btn-icon', props.className);
    var inner = [
      props.loading ? h('span', { key: 's', className: 'sf-spin', 'aria-hidden': 'true' }) : null,
      h('span', { key: 'l', className: 'sf-btn-label', style: { display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' } }, props.icon ? h(Icon, { name: props.icon }) : null, props.children)
    ];
    var a11y = { 'aria-busy': props.loading ? 'true' : undefined, 'aria-label': iconOnly ? props.label : undefined };
    if (props.href) return h('a', Object.assign({}, rest, a11y, { href: props.href, className: cls }), inner);
    return h('button', Object.assign({ type: 'button' }, rest, a11y, { className: cls, disabled: props.disabled || props.loading }), inner);
  }

  var fieldSeq = 0;
  function TextField(props) {
    var idRef = React.useRef(null);
    if (!idRef.current) idRef.current = props.id || 'sf-field-' + (++fieldSeq);
    var id = idRef.current;
    var rest = omit(props, ['label', 'help', 'error', 'prefix', 'optional', 'id', 'className']);
    var described = props.error || props.help ? id + '-msg' : undefined;
    return h('div', { className: cx('sf-field', props.error && 'sf-field-error', props.className) },
      h('label', { className: 'sf-field-label', htmlFor: id }, props.label, props.optional ? h('span', { className: 'sf-field-opt' }, ' (optional)') : null),
      h('div', { className: 'sf-field-box' },
        props.prefix ? h('span', { className: 'sf-field-prefix', 'aria-hidden': 'true' }, props.prefix) : null,
        h('input', Object.assign({ type: 'text' }, rest, { id: id, 'aria-invalid': props.error ? 'true' : undefined, 'aria-describedby': described }))),
      props.error
        ? h('p', { className: 'sf-field-err', id: described, role: 'alert' }, h(Icon, { name: 'alert' }), props.error)
        : props.help ? h('p', { className: 'sf-field-help', id: described }, props.help) : null);
  }

  function ChoiceCards(props) {
    var st = React.useState(props.defaultValue || null);
    var value = props.value !== undefined ? props.value : st[0];
    var name = props.name || 'sf-choice';
    function pick(v) { if (props.value === undefined) st[1](v); if (props.onChange) props.onChange(v); }
    return h('fieldset', { className: 'sf-choices' },
      props.legend ? h('legend', null, props.legend) : null,
      (props.options || []).map(function (o) {
        var on = value === o.value;
        return h('label', { key: o.value, className: cx('sf-choice', on && 'is-on') },
          h('input', { type: 'radio', name: name, value: o.value, checked: on, onChange: function () { pick(o.value); } }),
          h('span', { className: 'sf-choice-dot', 'aria-hidden': 'true' }),
          h('span', { className: 'sf-choice-text' },
            h('span', { className: 'sf-choice-label' }, o.label),
            o.detail ? h('span', { className: 'sf-choice-detail' }, o.detail) : null),
          o.price ? h('span', { className: 'sf-choice-price' }, o.price) : null);
      }));
  }

  function SlotPicker(props) {
    var days = props.days || [];
    var ds = React.useState(0), dayIdx = ds[0];
    var ss = React.useState(props.defaultValue || null);
    var value = props.value !== undefined ? props.value : ss[0];
    function pick(v) { if (props.value === undefined) ss[1](v); if (props.onChange) props.onChange(v); }
    var day = days[dayIdx] || { slots: [] };
    var open = day.slots.filter(function (s) { return s.available !== false; }).length;
    return h('div', { className: 'sf-slots' },
      h('div', { className: 'sf-days', role: 'tablist', 'aria-label': 'Day' },
        days.map(function (d, i) {
          return h('button', { key: d.id || i, type: 'button', role: 'tab', 'aria-selected': i === dayIdx, className: cx('sf-day', i === dayIdx && 'is-on'), onClick: function () { ds[1](i); } },
            h('span', { className: 'sf-day-name' }, d.weekday), h('span', { className: 'sf-day-num' }, d.date));
        })),
      open === 0
        ? h('p', { className: 'sf-slot-empty' }, props.emptyText || 'No open times this day. Try another day or message us on WhatsApp.')
        : h('div', { className: 'sf-slot-grid', role: 'radiogroup', 'aria-label': 'Time' },
          day.slots.map(function (s) {
            var id = (day.id || dayIdx) + ' ' + s.time, on = value === id, off = s.available === false;
            return h('button', { key: s.time, type: 'button', role: 'radio', 'aria-checked': on, disabled: off, 'aria-label': off ? s.time + ', taken' : s.time, className: cx('sf-slot', on && 'is-on'), onClick: function () { pick(id); } }, s.time);
          })));
  }

  function Steps(props) {
    var total = props.total || 4, current = props.current || 1, segs = [];
    for (var i = 1; i <= total; i++) segs.push(h('span', { key: i, className: cx('sf-steps-seg', i <= current && 'is-done') }));
    return h('div', { className: 'sf-steps' },
      h('span', { className: 'sf-steps-text' }, h('b', null, 'Step ' + current + ' of ' + total), props.label ? ' · ' + props.label : ''),
      h('div', { className: 'sf-steps-track', style: { gridTemplateColumns: 'repeat(' + total + ', 1fr)' }, 'aria-hidden': 'true' }, segs));
  }

  function PriceTable(props) {
    return h('table', { className: 'sf-prices' },
      props.caption ? h('caption', { style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, props.caption) : null,
      h('thead', null, h('tr', null, h('th', { scope: 'col' }, props.itemHeading || 'Visit'), h('th', { scope: 'col' }, props.priceHeading || 'Price'))),
      h('tbody', null, (props.rows || []).map(function (r, i) {
        return h('tr', { key: i },
          h('td', null, h('div', { className: 'sf-price-name' }, r.name), r.note ? h('div', { className: 'sf-price-note' }, r.note) : null),
          h('td', null, h('div', { className: 'sf-price-amt' }, r.price), r.each ? h('div', { className: 'sf-price-note sf-num' }, r.each) : null));
      })));
  }

  function BookingBar(props) {
    return h('div', { className: 'sf-bar', role: 'region', 'aria-label': 'Book a visit' },
      h('div', { className: 'sf-bar-main' },
        h(Button, { variant: 'primary', size: 'lg', fullWidth: true, href: props.bookHref, onClick: props.onBook }, props.label || 'Book an assessment'),
        props.detail ? h('span', { className: 'sf-bar-detail' }, props.detail) : null),
      props.whatsappHref ? h(Button, { variant: 'tinted', size: 'lg', icon: 'chat', label: 'Chat on WhatsApp', href: props.whatsappHref }) : null,
      props.phoneHref ? h(Button, { variant: 'tinted', size: 'lg', icon: 'phone', label: 'Call the clinic', href: props.phoneHref }) : null);
  }

  var TONE_ICON = { success: 'check', warning: 'clock', critical: 'alert' };
  function Badge(props) {
    var tone = props.tone || 'neutral';
    return h('span', { className: cx('sf-badge', 'sf-badge-' + tone) }, TONE_ICON[tone] ? h(Icon, { name: TONE_ICON[tone] }) : null, props.children);
  }

  var STATUS = { overdue: ['critical', 'Overdue'], due: ['warning', 'Due soon'], new: ['action', 'New'], booked: ['success', 'Booked'], waiting: ['neutral', 'Waiting'] };
  function LeadRow(props) {
    var s = STATUS[props.status] || STATUS.waiting;
    return h('div', { className: 'sf-lead', role: 'button', tabIndex: 0, onClick: props.onOpen, onKeyDown: function (e) { if ((e.key === 'Enter' || e.key === ' ') && props.onOpen) { e.preventDefault(); props.onOpen(); } } },
      h('div', { className: 'sf-lead-main' },
        h('div', { className: 'sf-lead-top' }, h('span', { className: 'sf-lead-name' }, props.name)),
        h('span', { className: 'sf-lead-sub' }, [props.source, props.service].filter(Boolean).join(' · '))),
      h('div', { className: 'sf-lead-side' },
        h(Badge, { tone: s[0] }, props.statusLabel || s[1]),
        props.due ? h('span', { className: 'sf-lead-due' }, props.due) : null,
        props.owner ? h('span', { className: 'sf-lead-owner' }, props.owner) : null));
  }

  window.Spinefit = Object.assign(window.Spinefit || {}, {
    Button: Button, TextField: TextField, ChoiceCards: ChoiceCards, SlotPicker: SlotPicker, Steps: Steps,
    PriceTable: PriceTable, BookingBar: BookingBar, Badge: Badge, LeadRow: LeadRow
  });
})();
