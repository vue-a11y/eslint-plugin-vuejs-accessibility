import rule from "../mouse-events-have-key-events";
import makeRuleTester from "./makeRuleTester";

makeRuleTester("mouse-events-have-key-events", rule, {
  valid: [
    "<div />",
    "<div @mouseover='void 0' @focus='void 0' />",
    "<div @mouseout='void 0' @blur='void 0' />",
    "<div @mouseover='tooltip.show' @focus='tooltip.show' />",
    "<div @mouseout='void 0' @blur='tooltip.hide' />"
  ],
  invalid: [
    {
      code: "<div @mouseover='tooltip.show' />",
      errors: [{ messageId: "mouseOver" }]
    },
    {
      code: "<div @mouseover='void 0' />",
      errors: [{ messageId: "mouseOver" }]
    },
    {
      code: "<div @mouseout='void 0' />",
      errors: [{ messageId: "mouseOut" }]
    },
    {
      code: "<div @mouseover='void 0' @focus='null' />",
      errors: [{ messageId: "mouseOver" }]
    },
    {
      code: "<div @mouseout='void 0' @blur='null' />",
      errors: [{ messageId: "mouseOut" }]
    }
  ]
});
