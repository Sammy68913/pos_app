package com.restaurant.pos.service;

import com.restaurant.pos.dto.CreateOrderItemRequest;
import com.restaurant.pos.dto.CreateOrderRequest;
import com.restaurant.pos.model.CustomerOrder;
import com.restaurant.pos.model.MenuItem;
import com.restaurant.pos.model.OrderItem;
import com.restaurant.pos.model.OrderStatus;
import com.restaurant.pos.repository.CustomerOrderRepository;
import com.restaurant.pos.repository.MenuItemRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class CustomerOrderService {

    private final CustomerOrderRepository customerOrderRepository;
    private final MenuItemRepository menuItemRepository;

    public CustomerOrderService(CustomerOrderRepository customerOrderRepository, MenuItemRepository menuItemRepository) {
        this.customerOrderRepository = customerOrderRepository;
        this.menuItemRepository = menuItemRepository;
    }

    public CustomerOrder create(CreateOrderRequest request) {
        CustomerOrder order = new CustomerOrder();
        order.setCustomerPhoneNumber(request.getCustomerPhoneNumber());
        order.setWaiterId(request.getWaiterId());
        order.setOrderType(request.getOrderType());
        order.setComments(request.getComments());
        order.setDate(LocalDate.now());
        order.setOrderTakenAt(LocalDateTime.now());
        order.setStatus(OrderStatus.IN_PROGRESS);
        order.setItems(mapOrderItems(request.getItems()));

        return customerOrderRepository.save(order);
    }

    public List<CustomerOrder> getAll() {
        return customerOrderRepository.findAll();
    }

    public CustomerOrder markReady(String orderId) {
        CustomerOrder order = customerOrderRepository.findById(orderId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Order not found"));
        order.setStatus(OrderStatus.READY);
        return customerOrderRepository.save(order);
    }

    private List<OrderItem> mapOrderItems(List<CreateOrderItemRequest> requestedItems) {
        return requestedItems.stream().map(requestedItem -> {
            MenuItem menuItem = menuItemRepository.findById(requestedItem.getMenuItemId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST,
                            "Invalid menu item id: " + requestedItem.getMenuItemId()));

            OrderItem orderItem = new OrderItem();
            orderItem.setMenuItemId(menuItem.getId());
            orderItem.setItemName(menuItem.getName());
            orderItem.setQuantity(requestedItem.getQuantity());
            orderItem.setUnitPrice(menuItem.getPrice());
            orderItem.setSelectedCustomizations(requestedItem.getSelectedCustomizations());
            return orderItem;
        }).toList();
    }
}
