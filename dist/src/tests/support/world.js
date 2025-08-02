"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.World = void 0;
const cucumber_1 = require("@cucumber/cucumber");
class World extends cucumber_1.World {
    constructor(options) {
        super(options);
    }
}
exports.World = World;
(0, cucumber_1.setWorldConstructor)(World);
