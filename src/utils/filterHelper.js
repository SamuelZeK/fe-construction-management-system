function selectedOf(array) {
  // console.log("array inside selectedOf")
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
    return selectedOf(this.slice());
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

function selectedObjsOf(array) {
  array = [...array];
  console.log("array inside selectedObjsOf", array);
  function toggled(i) {
    if (i != undefined) {
      this[i].checked = !this[i].checked;
    } else {
      if (this.all) {
        this.forEach((v, i) => (this[i].checked = !this[i].checked));
      } else {
        this.forEach((v, i) => (this[i].checked = true));
      }
    }
    return selectedObjsOf(this.slice());
  }

  Object.defineProperty(array, "all", {
    enumerable: false,
    get: function () {
      return this.every((i) => i);
    },
  });

  array.toggled = toggled;

  let arr = array.map((obj) => {
    obj.checked = true;
    return obj;
  });
  console.log("arr selectedObjsOf", arr);
  return arr;
}

function filterObjOf(object) {
  object = JSON.parse(JSON.stringify(object));

  function setAll(value) {
    for (let filterCategory in this)
      for (let filterCategoryValue in this[filterCategory].values)
        this[filterCategory].values[filterCategoryValue].value = value;
  }

  function toggled(toggleFilterCategory, toggleFilterCategoryValue) {
    // let obj = filterObjOf(JSON.parse(JSON.stringify(this)));
    let obj = this;
    if (toggleFilterCategory == undefined) {
      obj.setAll(!obj.all);
    } else {
      obj[toggleFilterCategory].values[toggleFilterCategoryValue].value =
        !obj[toggleFilterCategory].values[toggleFilterCategoryValue].value;
    }
    return filterObjOf(obj);
  }

  Object.defineProperty(object, "all", {
    enumerable: false,
    get: function () {
      // let oldObj = JSON.stringify(this["is active"]);
      // let oldObj2 = JSON.stringify(this["projects working on"]);
      for (let filterCategory in this)
        for (let filterCategoryValue in this[filterCategory].values) {
          if (!this[filterCategory].values[filterCategoryValue].value) {
            return false;
          }
        }
      return true;
    },
  });

  Object.defineProperty(object, "setAll", {
    enumerable: false,
    value: setAll,
  });
  Object.defineProperty(object, "toggled", {
    enumerable: false,
    value: toggled,
  });
  const props = [];
  for (let prop in object) props.push(prop);
  return object;
}

export { filterObjOf, selectedObjsOf };
