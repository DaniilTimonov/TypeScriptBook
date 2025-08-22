var ProfessionAction;
(function (ProfessionAction) {
    ProfessionAction["doctor"] = "treat";
    ProfessionAction["teacher"] = "teach";
})(ProfessionAction || (ProfessionAction = {}));
for (var _i = 0, _a = Object.entries(ProfessionAction); _i < _a.length; _i++) {
    var _b = _a[_i], key = _b[0], value = _b[1];
    console.log(key, value);
}
