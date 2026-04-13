import { c as createLucideIcon, r as reactExports, l as useComposedRefs, j as jsxRuntimeExports, k as cn, u as useLang, L as Link, B as Button, S as Search, e as Badge, g as ue } from "./index-BR65HT2b.js";
import { u as useControllableState, P as Primitive, h as composeEventHandlers, i as usePrevious, j as useSize, k as createContextScope, D as Dialog, e as DialogContent, f as DialogHeader, g as DialogTitle, S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BXAB-nJn.js";
import { I as Input } from "./input-CReTC54o.js";
import { L as Label } from "./label-C5Hpw3oM.js";
import { T as Textarea } from "./textarea-Y4Gf05iO.js";
import { u as useProducts, m as useAdminAddProduct, n as useAdminUpdateProduct } from "./api-DpimAz4e.js";
import { u as useAdminStore } from "./adminStore-BOopwMvI.js";
import { A as ArrowLeft } from "./arrow-left-B8EzdxTp.js";
import { P as Package } from "./package-Bht0XTU6.js";
import "./x-DgCeYtHc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 16h6", key: "100bgy" }],
  ["path", { d: "M19 13v6", key: "85cyf1" }],
  [
    "path",
    {
      d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",
      key: "e7tb2h"
    }
  ],
  ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }],
  ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
  ["line", { x1: "12", x2: "12", y1: "22", y2: "12", key: "a4e8g8" }]
];
const PackagePlus = createLucideIcon("package-plus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
const Pencil = createLucideIcon("pencil", __iconNode);
var SWITCH_NAME = "Switch";
var [createSwitchContext] = createContextScope(SWITCH_NAME);
var [SwitchProvider, useSwitchContext] = createSwitchContext(SWITCH_NAME);
var Switch$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeSwitch,
      name,
      checked: checkedProp,
      defaultChecked,
      required,
      disabled,
      value = "on",
      onCheckedChange,
      form,
      ...switchProps
    } = props;
    const [button, setButton] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
    const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
    const isFormControl = button ? form || !!button.closest("form") : true;
    const [checked, setChecked] = useControllableState({
      prop: checkedProp,
      defaultProp: defaultChecked ?? false,
      onChange: onCheckedChange,
      caller: SWITCH_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(SwitchProvider, { scope: __scopeSwitch, checked, disabled, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.button,
        {
          type: "button",
          role: "switch",
          "aria-checked": checked,
          "aria-required": required,
          "data-state": getState(checked),
          "data-disabled": disabled ? "" : void 0,
          disabled,
          value,
          ...switchProps,
          ref: composedRefs,
          onClick: composeEventHandlers(props.onClick, (event) => {
            setChecked((prevChecked) => !prevChecked);
            if (isFormControl) {
              hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
              if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
            }
          })
        }
      ),
      isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        SwitchBubbleInput,
        {
          control: button,
          bubbles: !hasConsumerStoppedPropagationRef.current,
          name,
          value,
          checked,
          required,
          disabled,
          form,
          style: { transform: "translateX(-100%)" }
        }
      )
    ] });
  }
);
Switch$1.displayName = SWITCH_NAME;
var THUMB_NAME = "SwitchThumb";
var SwitchThumb = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeSwitch, ...thumbProps } = props;
    const context = useSwitchContext(THUMB_NAME, __scopeSwitch);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-state": getState(context.checked),
        "data-disabled": context.disabled ? "" : void 0,
        ...thumbProps,
        ref: forwardedRef
      }
    );
  }
);
SwitchThumb.displayName = THUMB_NAME;
var BUBBLE_INPUT_NAME = "SwitchBubbleInput";
var SwitchBubbleInput = reactExports.forwardRef(
  ({
    __scopeSwitch,
    control,
    checked,
    bubbles = true,
    ...props
  }, forwardedRef) => {
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(ref, forwardedRef);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = ref.current;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        setChecked.call(input, checked);
        input.dispatchEvent(event);
      }
    }, [prevChecked, checked, bubbles]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: checked,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0
        }
      }
    );
  }
);
SwitchBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
  return checked ? "checked" : "unchecked";
}
var Root = Switch$1;
var Thumb = SwitchThumb;
function Switch({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "switch",
      className: cn(
        "peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Thumb,
        {
          "data-slot": "switch-thumb",
          className: cn(
            "bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
          )
        }
      )
    }
  );
}
const CATEGORIES = [
  "Grocery",
  "Dairy",
  "Snacks",
  "Beverages",
  "Household",
  "Fruits",
  "Vegetables",
  "Personal Care",
  "Other"
];
function StockBadge({ qty }) {
  if (qty === 0)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full", children: "Out" });
  if (qty < 3)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full", children: qty });
  if (qty <= 5)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-bold text-yellow-700 bg-yellow-50 px-2 py-0.5 rounded-full", children: qty });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-full", children: qty });
}
function EditProductDialog({
  product,
  open,
  onClose
}) {
  const { t } = useLang();
  const [active, setActive] = reactExports.useState(product.active);
  const [stockQty, setStockQty] = reactExports.useState(String(product.stock_qty));
  const [price, setPrice] = reactExports.useState(String(product.price));
  const update = useAdminUpdateProduct();
  async function handleSave() {
    const res = await update.mutateAsync({
      id: product.id,
      active,
      stockQty: stockQty ? Number.parseInt(stockQty) : void 0,
      price: price ? Number.parseInt(price) : void 0
    });
    if (res) {
      ue.success("Product updated ✓");
      onClose();
    } else ue.error("Update failed");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display font-black flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: product.emoji }),
      t("admin.updateProduct")
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground -mt-2 mb-2", children: product.name }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 py-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-3 rounded-xl bg-muted/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold", children: "Active listing" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Show on storefront" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: active, onCheckedChange: setActive })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-bold", children: "Stock Quantity" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: stockQty,
            onChange: (e) => setStockQty(e.target.value),
            type: "number",
            min: "0",
            className: "mt-1.5 h-11",
            "data-ocid": "edit-stock-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-bold", children: "Price (₹)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: price,
            onChange: (e) => setPrice(e.target.value),
            type: "number",
            min: "1",
            className: "mt-1.5 h-11",
            "data-ocid": "edit-price-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          className: "w-full h-11 bg-primary text-primary-foreground font-black rounded-xl",
          onClick: handleSave,
          disabled: update.isPending,
          "data-ocid": "save-product-btn",
          children: update.isPending ? "Saving..." : "Save Changes"
        }
      )
    ] })
  ] }) });
}
function ProductRow({ product }) {
  const [editOpen, setEditOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "card-clean p-3 flex items-center gap-3",
        "data-ocid": `product-row-${product.id}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 text-2xl", children: product.emoji }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-sm text-foreground truncate", children: product.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: product.category }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold text-accent", children: [
                "₹",
                product.price
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(StockBadge, { qty: product.stock_qty }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: product.active ? "default" : "secondary",
                className: `text-[10px] ${product.active ? "bg-accent/10 text-accent border-accent/30" : ""}`,
                children: product.active ? "Active" : "Off"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "h-8 w-8 p-0 rounded-lg",
                onClick: () => setEditOpen(true),
                "data-ocid": `edit-product-${product.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      EditProductDialog,
      {
        product,
        open: editOpen,
        onClose: () => setEditOpen(false)
      }
    )
  ] });
}
function AddProductDialog() {
  const { t } = useLang();
  const [open, setOpen] = reactExports.useState(false);
  const addProduct = useAdminAddProduct();
  const [form, setForm] = reactExports.useState({
    name: "",
    emoji: "🛍️",
    category: "Grocery",
    price: "",
    stock_qty: "",
    min_qty: "1",
    description: ""
  });
  function setField(k, v) {
    setForm((f) => ({ ...f, [k]: v }));
  }
  async function handleAdd() {
    if (!form.name.trim() || !form.price || !form.stock_qty) {
      ue.error("Fill required fields: name, price, stock");
      return;
    }
    await addProduct.mutateAsync({
      name: form.name,
      emoji: form.emoji,
      category: form.category,
      price: BigInt(form.price),
      stock_qty: BigInt(form.stock_qty),
      min_qty: BigInt(form.min_qty || "1"),
      description: form.description
    });
    ue.success("Product added ✓");
    setOpen(false);
    setForm({
      name: "",
      emoji: "🛍️",
      category: "Grocery",
      price: "",
      stock_qty: "",
      min_qty: "1",
      description: ""
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        className: "h-10 bg-primary text-primary-foreground font-bold rounded-xl",
        onClick: () => setOpen(true),
        "data-ocid": "add-product-btn",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PackagePlus, { className: "w-4 h-4 mr-1.5" }),
          t("admin.addProduct")
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: setOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-h-[90vh] overflow-y-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display font-black", children: t("admin.addProduct") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 py-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-bold", children: "Product Name *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: form.name,
              onChange: (e) => setField("name", e.target.value),
              placeholder: "Amul Gold Milk 1L",
              className: "mt-1.5 h-11",
              "data-ocid": "add-name-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-bold", children: "Emoji" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.emoji,
                onChange: (e) => setField("emoji", e.target.value),
                className: "mt-1.5 h-11 text-2xl",
                maxLength: 4
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-bold", children: "Category" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: form.category,
                onValueChange: (v) => setField("category", v),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "mt-1.5 h-11", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c)) })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-bold", children: "Price ₹ *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.price,
                onChange: (e) => setField("price", e.target.value),
                type: "number",
                min: "1",
                placeholder: "49",
                className: "mt-1.5 h-11",
                "data-ocid": "add-price-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-bold", children: "Stock *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.stock_qty,
                onChange: (e) => setField("stock_qty", e.target.value),
                type: "number",
                min: "0",
                placeholder: "50",
                className: "mt-1.5 h-11",
                "data-ocid": "add-stock-input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-bold", children: "Description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              value: form.description,
              onChange: (e) => setField("description", e.target.value),
              placeholder: "Short product description...",
              className: "mt-1.5 resize-none",
              rows: 2
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            className: "w-full h-11 bg-primary text-primary-foreground font-black rounded-xl",
            onClick: handleAdd,
            disabled: addProduct.isPending,
            "data-ocid": "submit-add-product-btn",
            children: addProduct.isPending ? "Adding..." : t("admin.addProduct")
          }
        )
      ] })
    ] }) })
  ] });
}
function AdminProductsPage() {
  const { t } = useLang();
  const { isLoggedIn } = useAdminStore();
  const { data: products = [], isFetching } = useProducts();
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const filtered = reactExports.useMemo(() => {
    if (!searchQuery.trim()) return products;
    const q = searchQuery.toLowerCase();
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }, [products, searchQuery]);
  if (!isLoggedIn) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-20 px-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground mb-3", children: t("admin.loginRequired") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "bg-primary text-primary-foreground font-bold", children: "Go to Login" }) })
    ] });
  }
  const lowStock = products.filter(
    (p) => p.stock_qty > 0 && p.stock_qty < 3
  ).length;
  const outOfStock = products.filter((p) => p.stock_qty === 0).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-3 py-4 w-full pb-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            className: "h-9 w-9 p-0 rounded-xl",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" })
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-xl text-foreground", children: t("admin.products") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            products.length,
            " items"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AddProductDialog, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-clean p-3 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-xl text-accent", children: products.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-medium", children: "Total" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-clean p-3 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-xl text-yellow-600", children: lowStock }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-medium", children: "Low Stock" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-clean p-3 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-xl text-destructive", children: outOfStock }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-medium", children: "Out of Stock" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: searchQuery,
          onChange: (e) => setSearchQuery(e.target.value),
          placeholder: "Search products...",
          className: "pl-9 h-10 rounded-xl",
          "data-ocid": "products-search"
        }
      )
    ] }),
    isFetching && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: ["a", "b", "c", "d", "e"].map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-loader h-16" }, id)) }),
    !isFetching && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center py-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-12 h-12 text-muted-foreground mb-3 opacity-40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground mb-1", children: "No products found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: searchQuery ? "Try a different search" : "Add your first product" })
    ] }),
    !isFetching && filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", "data-ocid": "products-list", children: filtered.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductRow, { product: p }, p.id)) })
  ] });
}
export {
  AdminProductsPage as default
};
