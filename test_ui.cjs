const fs = require("fs"),
  vm = require("vm"),
  assert = require("assert");
const nodes = {},
  el = (id) => (nodes[id] ??= { value: "", querySelector: () => ({}) });
const c = {
  document: { getElementById: el, querySelector: el, querySelectorAll: () => [{}, {}] },
  location: { protocol: "file:" },
};
const code = fs.readFileSync("index.html", "utf8").split("<script>")[1].split("</script>")[0];
const run = (s) => vm.runInNewContext(code + ";" + s, { ...c });
assert(run("download.slice(1).reduce((s,r)=>s+r[1],0)") == 32142262);
console.log("Sales OK");
run(" $('f2').value='West';paint(5)");
assert(nodes.app.innerHTML.includes("Mini speaker"));
