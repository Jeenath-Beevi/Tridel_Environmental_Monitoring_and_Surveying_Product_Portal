package com.jeenath.tridel.service;

import com.jeenath.tridel.model.Products;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.List;
import java.util.Optional;

public interface IProductService {
    Products addNewProduct(MultipartFile photo, String productType, String productName, String description, BigDecimal productPrice) throws IOException, SQLException;

    List<String> getAllProductTypes();

    List<Products> getAllProducts();

    byte[] getProductPhotoByProductId(Long productId) throws SQLException;

    void deleteProduct(Long productId);

    Products updateProduct(Long productId, String productType, String productName, String description, BigDecimal productPrice, byte[] photoBytes);

    Optional<Products> getProductById(Long productId);

}
