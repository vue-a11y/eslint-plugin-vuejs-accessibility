import type { Rule } from "eslint";
import type { AST } from "vue-eslint-parser";
import { elementRoles } from "aria-query";

import {
  defineTemplateBodyVisitor,
  getElementAttributeValue,
  getElementType,
  makeDocsURL,
  matchesElementRole
} from "../utils";

const exceptions: { [type: string]: string[] } = { nav: ["navigation"] };

// Only expressions whose syntax explicitly permits an absent attribute are
// considered here. The rule does not infer the type of component state.
function mayReturnNullish(
  expression: AST.VExpressionContainer["expression"]
): boolean {
  switch (expression?.type) {
    case "Literal":
      return expression.value === null;
    case "Identifier":
      return expression.name === "undefined";
    case "UnaryExpression":
      return expression.operator === "void";
    case "ConditionalExpression":
      return (
        mayReturnNullish(expression.consequent) ||
        mayReturnNullish(expression.alternate)
      );
    case "LogicalExpression":
      return (
        (expression.operator === "&&" && mayReturnNullish(expression.left)) ||
        mayReturnNullish(expression.right)
      );
    default:
      return false;
  }
}

function getImplicitRoleSet(node: AST.VElement): any[] | null {
  const matchingRoles = elementRoles
    .entries()
    .filter(([consept]) => {
      return matchesElementRole(node, consept);
    })
    .sort(([a], [b]) => {
      // try ordering by the concept that is more difficult to match first.
      // the number of attributes needed to "match" is used here as a proxy of
      // that difficulty.
      return (b.attributes?.length ?? 0) - (a.attributes?.length ?? 0);
    });

  const [concept, roleSet = null] = matchingRoles[0] || [];
  // Vue removes bindings whose value is null or undefined. An explicit role
  // can therefore be necessary even when its required attribute is present in the template.
  if (
    concept?.attributes?.some(({ name }) => {
      const value = getElementAttributeValue(node, name);
      return (
        typeof value === "object" &&
        value !== null &&
        "type" in value &&
        mayReturnNullish(value)
      );
    })
  ) {
    return null;
  }

  // The types for this are wrong, it's actually a string[]
  return roleSet as unknown as string[];
}

const rule: Rule.RuleModule = {
  meta: {
    type: "problem",
    docs: {
      url: makeDocsURL("no-redundant-roles")
    },
    messages: {
      default:
        "The element {{type}} has an implicit role of {{role}}. Defining this explicitly is redundant and should be avoided."
    },
    schema: [
      {
        type: "object",
        additionalProperties: {
          type: "array",
          items: {
            type: "string"
          },
          uniqueItems: true
        }
      }
    ]
  },
  create(context) {
    return defineTemplateBodyVisitor(context, {
      VElement(node) {
        // most elements have no role, so bail before the costly implicit role lookup
        const explicitRole = getElementAttributeValue(node, "role");
        if (!explicitRole) {
          return;
        }

        const implicitRoleSet = getImplicitRoleSet(node);
        if (!implicitRoleSet) {
          return;
        }

        const type = getElementType(node);

        const permittedRoles = context.options[0] || {};
        if (
          (permittedRoles[type] || [])
            .concat(exceptions[type] || [])
            .includes(explicitRole)
        ) {
          return;
        }

        if (implicitRoleSet.includes(explicitRole)) {
          context.report({
            node,
            messageId: "default",
            data: { type, role: explicitRole.toString() }
          });
        }
      }
    });
  }
};

export default rule;
