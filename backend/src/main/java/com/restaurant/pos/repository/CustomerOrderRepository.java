package com.restaurant.pos.repository;

import com.restaurant.pos.model.CustomerOrder;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface CustomerOrderRepository extends MongoRepository<CustomerOrder, String> {
}
