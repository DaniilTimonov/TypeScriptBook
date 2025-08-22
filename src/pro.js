// Реализуем .zip
Array.prototype.zip = function (list) {
    return this.map(function (v, k) {
        return tuple(v, list[k]);
    });
};
