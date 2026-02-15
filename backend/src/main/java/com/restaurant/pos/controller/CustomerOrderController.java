package com.restaurant.pos.controller;

import com.restaurant.pos.dto.CreateOrderRequest;
import com.restaurant.pos.model.CustomerOrder;
import com.restaurant.pos.service.CustomerOrderService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class CustomerOrderController {

    private final CustomerOrderService customerOrderService;

    public CustomerOrderController(CustomerOrderService customerOrderService) {
        this.customerOrderService = customerOrderService;
    }

    @PostMapping
    public CustomerOrder create(@Valid @RequestBody CreateOrderRequest request) {
        return customerOrderService.create(request);
    }

    @GetMapping
    public List<CustomerOrder> getAll() {
        return customerOrderService.getAll();
    }

    @PatchMapping("/{orderId}/ready")
    public CustomerOrder markReady(@PathVariable String orderId) {
        return customerOrderService.markReady(orderId);
    }
}
