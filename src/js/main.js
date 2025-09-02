import { products } from "./data.js";

const source = document.getElementById("product-template").innerHTML;

const template = Handlebars.compile(source);

const html = template(products);

document.getElementById("products-container").innerHTML = html;