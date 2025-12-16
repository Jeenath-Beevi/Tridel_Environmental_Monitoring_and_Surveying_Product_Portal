package com.jeenath.tridel.repository;

import com.jeenath.tridel.model.Products;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ProductRepository extends JpaRepository<Products, Long> {

    @Query("SELECT DISTINCT p.productType FROM Products p")
    List<String> findDistinctType();

}
