function selectedOf(array) {
  function toggled(i) {
    if (i != null) {
      this[i] = !this[i];
    } else {
      this.forEach((v, i) => (this[i] = !this[i]));
    }
    return this;
  }
  function all() {
    return this.every((i) => i);
  }
  array.toggled = toggled;
  //   Object.defineProperty(array, "all", {
  //     get: function () {
  //       return this.every((i) => i);
  //     },
  //   });
  function all() {
    return this.every((i) => i);
  }
  array.all = all;
  return array;
}
export default selectedOf;
