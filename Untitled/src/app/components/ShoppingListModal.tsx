import { useState } from "react";
import imgCartIcon from "figma:asset/61106c1943292b3b2f18f7370cebd586b033e10b.png";

const R = "'Roboto', sans-serif";

type Ingredient = { name: string; amount: string };

type Props = {
  recipeName: string;
  ingredients: Ingredient[];
  open: boolean;
  onClose: () => void;
  onAddToCart: (selected: Ingredient[]) => void;
};

// Split ingredients: first 3 = main, rest = secondary (mirrors Figma layout)
function splitIngredients(ingredients: Ingredient[]) {
  return {
    main: ingredients.slice(0, Math.ceil(ingredients.length / 2)),
    secondary: ingredients.slice(Math.ceil(ingredients.length / 2)),
  };
}

export function ShoppingListModal({ recipeName, ingredients, open, onClose, onAddToCart }: Props) {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const { main, secondary } = splitIngredients(ingredients);

  const toggle = (name: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      next.has(name) ? next.delete(name) : next.add(name);
      return next;
    });
  };

  const handleAddAll = () => {
    onAddToCart(ingredients.filter((i) => checked.has(i.name)));
    onClose();
  };

  if (!open) return null;

  return (
    <>
      {/* Scrim */}
      <div
        onClick={onClose}
        style={{
          position: "fixed", inset: 0,
          backgroundColor: "rgba(0,0,0,0.4)",
          zIndex: 40,
        }}
      />

      {/* MD3 Bottom Sheet */}
      <div
        style={{
          position: "fixed",
          left: "50%",
          bottom: 0,
          transform: "translateX(-50%)",
          width: "100%",
          maxWidth: 430,
          backgroundColor: "#FFFBFE",
          borderRadius: "28px 28px 0 0",
          zIndex: 50,
          maxHeight: "85vh",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 -4px 24px rgba(0,0,0,0.15)",
          fontFamily: R,
        }}
      >
        {/* Drag handle */}
        <div style={{ display: "flex", justifyContent: "center", paddingTop: 12, paddingBottom: 4 }}>
          <div style={{ width: 32, height: 4, borderRadius: 2, backgroundColor: "#CAC4D0" }} />
        </div>

        {/* Header */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "8px 20px 12px",
          borderBottom: "1px solid #E7E0EC",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src={imgCartIcon} alt="cart" style={{ width: 24, height: 24, objectFit: "contain" }} />
            <span style={{ fontSize: 18, fontWeight: 600, color: "#1C1B1F" }}>Danh sách mua sắm</span>
          </div>
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", cursor: "pointer", padding: 4, borderRadius: 20 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="#49454F" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Recipe name chip */}
        <div style={{ padding: "10px 20px 4px" }}>
          <span style={{
            display: "inline-block",
            backgroundColor: "#2AD2C115",
            border: "1px solid #2AD2C140",
            borderRadius: 20,
            padding: "3px 12px",
            fontSize: 12,
            fontWeight: 500,
            color: "#00857A",
          }}>
            {recipeName}
          </span>
        </div>

        {/* Scrollable list */}
        <div style={{ flex: 1, overflowY: "auto", padding: "0 0 8px" }}>
          {/* Section: Nguyên liệu chính */}
          <SectionHeader title="Nguyên liệu chính" />
          {main.map((ing) => (
            <IngredientRow
              key={ing.name}
              ing={ing}
              checked={checked.has(ing.name)}
              onToggle={() => toggle(ing.name)}
            />
          ))}

          {/* Section: Nguyên liệu phụ */}
          {secondary.length > 0 && (
            <>
              <SectionHeader title="Nguyên liệu phụ" />
              {secondary.map((ing) => (
                <IngredientRow
                  key={ing.name}
                  ing={ing}
                  checked={checked.has(ing.name)}
                  onToggle={() => toggle(ing.name)}
                />
              ))}
            </>
          )}
        </div>

        {/* Footer actions */}
        <div style={{
          padding: "12px 20px 28px",
          borderTop: "1px solid #E7E0EC",
          display: "flex",
          gap: 10,
        }}>
          {/* Select all */}
          <button
            onClick={() => {
              if (checked.size === ingredients.length) {
                setChecked(new Set());
              } else {
                setChecked(new Set(ingredients.map((i) => i.name)));
              }
            }}
            style={{
              flex: 1,
              height: 44,
              borderRadius: 22,
              border: "1px solid #2AD2C1",
              backgroundColor: "transparent",
              color: "#00857A",
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
              fontFamily: R,
            }}
          >
            {checked.size === ingredients.length ? "Bỏ chọn tất cả" : "Chọn tất cả"}
          </button>

          {/* Add to cart */}
          <button
            onClick={handleAddAll}
            disabled={checked.size === 0}
            style={{
              flex: 1,
              height: 44,
              borderRadius: 22,
              border: "none",
              backgroundColor: checked.size === 0 ? "#CAC4D0" : "#2AD2C1",
              color: checked.size === 0 ? "#49454F" : "#fff",
              fontSize: 14,
              fontWeight: 600,
              cursor: checked.size === 0 ? "not-allowed" : "pointer",
              fontFamily: R,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Thêm vào giỏ {checked.size > 0 ? `(${checked.size})` : ""}
          </button>
        </div>
      </div>
    </>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div style={{
      padding: "14px 20px 6px",
      backgroundColor: "#F7F2FA",
    }}>
      <span style={{
        fontFamily: "'Be Vietnam Pro', sans-serif",
        fontSize: 16,
        fontWeight: 600,
        color: "#1C1B1F",
        letterSpacing: 0.1,
      }}>
        {title}
      </span>
    </div>
  );
}

function IngredientRow({
  ing,
  checked,
  onToggle,
}: {
  ing: Ingredient;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        padding: "13px 20px",
        borderBottom: "1px solid #F3F4F6",
        backgroundColor: checked ? "#E8F5FD" : "transparent",
        border: "none",
        borderBottomWidth: 1,
        borderBottomStyle: "solid",
        borderBottomColor: "#F3F4F6",
        cursor: "pointer",
        fontFamily: R,
        textAlign: "left",
        gap: 12,
      }}
    >
      {/* MD3 Checkbox */}
      <div style={{
        width: 20, height: 20, borderRadius: 4,
        border: `2px solid ${checked ? "#2AD2C1" : "#79747E"}`,
        backgroundColor: checked ? "#2AD2C1" : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0,
        transition: "all 0.15s",
      }}>
        {checked && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>

      {/* Name */}
      <span style={{
        flex: 1,
        fontSize: 15,
        fontWeight: checked ? 500 : 400,
        color: checked ? "#1C1B1F" : "#101828",
        textDecoration: checked ? "line-through" : "none",
        transition: "all 0.15s",
      }}>
        {ing.name}
      </span>

      {/* Amount */}
      <span style={{
        fontSize: 13,
        fontWeight: 400,
        color: "#4A5565",
        marginRight: 8,
        whiteSpace: "nowrap",
      }}>
        {ing.amount}
      </span>

      {/* Cart icon */}
      <img src={imgCartIcon} alt="" style={{ width: 20, height: 20, objectFit: "contain", opacity: 0.6 }} />
    </button>
  );
}
