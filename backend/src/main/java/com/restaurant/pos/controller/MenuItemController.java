package com.restaurant.pos.controller;

import com.restaurant.pos.model.MenuItem;
import com.restaurant.pos.service.MenuItemService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/menu-items")
public class MenuItemController {

    private final MenuItemService menuItemService;

    public MenuItemController(MenuItemService menuItemService) {
        this.menuItemService = menuItemService;
    }

    @PostMapping
    public MenuItem create(@Valid @RequestBody MenuItem menuItem) {
        return menuItemService.create(menuItem);
    }

    @GetMapping
    public List<MenuItem> getAll() {
        return menuItemService.getAll();
    }
}
