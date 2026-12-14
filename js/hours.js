/* Generated from site.config.json by build.mjs. Edit the config, not this file. */
window.SOTO = {
  tz: 'America/Detroit',
  // 0 = Sunday ... 6 = Saturday; [open, close] in hours, null = closed
  hours: {"0":null,"1":[14.5,21],"2":[14.5,21],"3":[14.5,21],"4":[14.5,21],"5":[14.5,21],"6":[10,20]},
  services: [{"id":"cut","en":"Adult cut","es":"Corte adulto","min":45,"price":30,"color":"#2d5bd3"},{"id":"kids","en":"Ages 15 & under","es":"Hasta 15 años","min":45,"price":25,"color":"#c3ccd9"},{"id":"lineup","en":"Line up","es":"Line up","min":15,"price":15,"color":"#7d8798"}],
  booking: 'https://book.thecut.co/Larson--Tobya-ltikoig',
  now: function () {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: this.tz, weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date());
    var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { day: days[o.weekday], minutes: (+o.hour) * 60 + (+o.minute), key: o.year + '-' + o.month + '-' + o.day };
  },
  fmt: function (mins, lang) {
    var h = Math.floor(mins / 60), m = mins % 60;
    if (lang === 'es') return h + ':' + (m < 10 ? '0' : '') + m;
    var ap = h >= 12 ? 'pm' : 'am', hh = h % 12 || 12;
    return hh + (m ? ':' + (m < 10 ? '0' : '') + m : '') + ap;
  }
};
