"""QA only: independent RFC5545 import/round-trip after browser ICS downloads.
Run in a separate environment with icalendar installed; no application dependency.
"""
import datetime
import json
from pathlib import Path
import icalendar

root = Path('docs/editorial-batch-three')
results = []
for locale in ('es', 'en'):
    file = root / 'print' / f'reminders-{locale}.ics'
    calendar = icalendar.Calendar.from_ical(file.read_bytes())
    events = calendar.walk('VEVENT')
    assert len(events) == 2
    for event in events:
        assert type(event.decoded('DTSTART')) is datetime.date
        assert event.decoded('DTEND') > event.decoded('DTSTART')
        assert event.get('UID')
        assert not event.get('ATTENDEE') and not event.get('ORGANIZER')
    assert len(icalendar.Calendar.from_ical(calendar.to_ical()).walk('VEVENT')) == 2
    results.append(dict(file=file.name, parser='icalendar', version=icalendar.__version__,
                        events=2, allDay=True, roundTripImport=True,
                        attendees=False, automaticSync=False))
(root / 'calendar-import-results.json').write_text(json.dumps(results, indent=2) + '\n')
print('PASS independent ICS import and round-trip ES/EN')
