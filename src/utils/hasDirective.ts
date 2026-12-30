import type { AST } from "vue-eslint-parser";

function hasDirective(node: AST.VElement, name: string) {
  return node.startTag.attributes.some(
    (attribute) =>
      attribute.directive && attribute.key.name.name === name.toLowerCase()
  );
}

export default hasDirective;
