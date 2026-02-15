package com.restaurant.pos.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

import java.util.ArrayList;
import java.util.List;

public class CreateOrderItemRequest {

    @NotBlank
    private String menuItemId;

    @Min(1)
    private int quantity;

    private List<String> selectedCustomizations = new ArrayList<>();

    public String getMenuItemId() {
        return menuItemId;
    }

    public void setMenuItemId(String menuItemId) {
        this.menuItemId = menuItemId;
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
}
