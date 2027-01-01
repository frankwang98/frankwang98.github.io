const assert = require('node:assert/strict');
const redirect = require('../assets/js/nav-aliases.js');

for (const [path, search, hash, expected] of [
  ['/webnav', '', '', '/WebNav/'],
  ['/webnav/', '', '', '/WebNav/'],
  ['/WEBNAV/', '', '', '/WebNav/'],
  ['/WeBnAv/index.html', '?lang=en', '#directory', '/WebNav/index.html?lang=en#directory'],
  ['/vidnav/', '', '', '/VidNav/'],
  ['/VIDNAV', '', '', '/VidNav/'],
  ['/vIdNaV/channels.html', '?channel=film', '#top', '/VidNav/channels.html?channel=film#top'],
  ['/VidNav/channels.html', '?channel=film', '#top', null],
  ['/WebNav/', '', '', null],
  ['/webnav-other/', '', '', null],
  ['/modernlife101/', '', '', null],
  ['/unknown/', '?x=webnav', '', null],
  ['/constructor/', '', '', null],
  ['/webnav//example.test', '', '', '/WebNav//example.test'],
]) {
  assert.equal(redirect(path, search, hash), expected, path);
}
console.log('Navigation case aliases: 14 checks passed');
