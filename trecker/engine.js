/* Невеликий рушій шаблону: перетворює розмітку з <template id="tpl"> на Preact-елементи. */
(function () {
  var h = preact.h, Fragment = preact.Fragment;
  var WHOLE = /^\{\{\s*([^}]+?)\s*\}\}$/, ANY = /\{\{\s*([^}]+?)\s*\}\}/g;
  function look(path, scope) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return +path;
    var parts = path.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
    return v;
  }
  function interp(str, scope) { return str.replace(ANY, function (m, p) { var v = look(p, scope); return v == null ? '' : String(v); }); }
  function val(str, scope) { var m = str.match(WHOLE); if (m) return look(m[1], scope); return str.indexOf('{{') >= 0 ? interp(str, scope) : str; }
  function kids(nodes, scope) { var out = []; for (var i = 0; i < nodes.length; i++) { var r = node(nodes[i], scope); if (r !== undefined) out.push(r); } return out; }
  function node(n, scope) {
    if (n.nodeType === 3) { var t = n.nodeValue; if (!/\S/.test(t)) return undefined; return t.indexOf('{{') >= 0 ? interp(t, scope) : t; }
    if (n.nodeType !== 1) return undefined;
    var tag = n.localName;
    if (tag === 'sc-if') return val(n.getAttribute('value'), scope) ? h(Fragment, null, kids(n.childNodes, scope)) : null;
    if (tag === 'sc-for') {
      var list = val(n.getAttribute('list'), scope) || [], as = n.getAttribute('as') || 'item';
      return h(Fragment, null, list.map(function (it, i) { var sc = Object.create(scope); sc[as] = it; sc.$index = i; return h(Fragment, { key: i }, kids(n.childNodes, sc)); }));
    }
    var props = {}, attrs = n.attributes;
    for (var j = 0; j < attrs.length; j++) {
      var name = attrs[j].name;
      if (name.indexOf('hint-') === 0) continue;
      var v = val(attrs[j].value, scope);
      if (name.slice(0, 2) === 'on') {
        var ev = name.slice(2).toLowerCase();
        if (ev === 'change' && (tag === 'input' || tag === 'textarea')) ev = 'input';
        props['on' + ev] = v; continue;
      }
      if (v === false || v == null) { if (name === 'disabled') props.disabled = false; continue; }
      if (name === 'value' && tag === 'input') { props.value = v; continue; }
      props[name] = v;
    }
    return h(tag, props, kids(n.childNodes, scope));
  }
  var root = null;
  window.renderTemplate = function (vals) {
    if (!root) { var c = document.getElementById('tpl').content; for (var i = 0; i < c.childNodes.length; i++) if (c.childNodes[i].nodeType === 1) { root = c.childNodes[i]; break; } }
    return node(root, vals);
  };
  window.DCLogic = class extends preact.Component { render() { return window.renderTemplate(this.renderVals()); } };
})();
