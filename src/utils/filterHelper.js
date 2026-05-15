function selectedOf(array) {
  function toggled(i) {
    if (i != undefined) {
      this[i] = !this[i];
    } else {
      if (this.all) {
        this.forEach((v, i) => (this[i] = !this[i]));
      } else {
        this.forEach((v, i) => (this[i] = true));
      }
    }
    return this;
  }

  Object.defineProperty(array, "all", {
    get: function () {
      return this.every((i) => i);
    },
  });
  array.toggled = toggled;
  //   array.all = all;
  return array;
}

function filterObjOf(object) {
  Object.defineProperty(object, "all", {
    enumerable: false,
    get: function () {
      for (let prop in this)
        for (let valueKey in this[prop].values)
          if (!this[prop].values[valueKey]) return false;
      return true;
    },
  });

  Object.defineProperty(object, "setAll", {
    enumerable: false,
    value: function () {
      for (let prop in this)
        for (let valueKey in this[prop].values)
          this[prop].values[valueKey] = true;
      return true;
    },
  });
  return object;
}
export default { filterObjOf, selectedOf };
