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

function selectableObjsOf(array) {
  array = [...array];
  function toggled(i) {
    if (i != undefined) {
      console.log("turning a specific one on/off");
      console.log("array before", JSON.stringify(this));
      this[i].checked = !this[i].checked;
      console.log("array after", JSON.stringify(this));
    } else {
      if (this.all) {
        console.log("turning them all off");
        console.log("array before", JSON.stringify(this));
        this.forEach((v, i) => (this[i].checked = false));
        console.log("array after", JSON.stringify(this));
      } else {
        console.log("turning them all on");
        this.forEach((v, i) => (this[i].checked = true));
      }
    }
    return selectableObjsOf(this);
  }

  array = array.map((obj) => {
    if (obj.checked == undefined) obj.checked = true;
    return obj;
  });

  Object.defineProperty(array, "any", {
    enumerable: false,
    get: function () {
      return this.some((i) => i.checked);
    },
  });

  Object.defineProperty(array, "all", {
    enumerable: false,
    get: function () {
      return this.every((i) => i.checked);
    },
  });

  array.toggled = toggled;

  return array;
}

function filterObjOf(object) {
  function deepCopy(object) {
    let newObj = {};
    for (let objKey in object) {
      newObj[objKey] = {};
      newObj[objKey].check = object[objKey].check;
      newObj[objKey].values = JSON.parse(JSON.stringify(object[objKey].values));
    }
    return newObj;
  }
  object = deepCopy(object);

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

export { filterObjOf, selectableObjsOf };
