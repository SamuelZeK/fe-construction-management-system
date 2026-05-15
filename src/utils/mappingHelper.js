function selectedOf(object) {
  function toggled(key) {
    if (i) {
      this[key] = !this[key];
    } else {
      Object.keys(this).forEach((key) => (this[key] = !this[key]));
    }
    return this;
  }
  function all() {
    return Object.keys(this).every((key) => this[key]);
  }
  object.toggled = toggled;
  //   Object.defineProperty(array, "all", {
  //     get: function () {
  //       return this.every((i) => i);
  //     },
  //   });
  function all() {
    return this.every((i) => i);
  }
  object.all = all;
  return object;
}
export default selectedOf;
