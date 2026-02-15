package com.restaurant.pos.model;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

public class OrderItem {

    @NotBlank
    private String menuItemId;

    @NotBlank
    private String itemName;

    @Min(1)
    private int quantity;

    private List<String> selectedCustomizations = new ArrayList<>();

    private BigDecimal unitPrice;

    public String getMenuItemId() {
        return menuItemId;
    }

    public void setMenuItemId(String menuItemId) {
        this.menuItemId = menuItemId;
    }

    public String getItemName() {
        return itemName;
    }

    public void setItemName(String itemName) {
        this.itemName = itemName;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public List<String> getSelectedCustomizations() {
        return selectedCustomizations;
    }

    public void setSelectedCustomizations(List<String> selectedCustomizations) {
        this.selectedCustomizations = selectedCustomizations;
    }

    public BigDecimal getUnitPrice() {
        return unitPrice;
    }

    public void setUnitPrice(BigDecimal unitPrice) {
        this.unitPrice = unitPrice;
    }
}
