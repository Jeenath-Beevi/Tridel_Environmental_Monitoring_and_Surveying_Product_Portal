package com.jeenath.tridel.controller;

import com.jeenath.tridel.exception.PhotoRetrievalException;
import com.jeenath.tridel.exception.ResourceNotFoundException;
import com.jeenath.tridel.model.Products;
import com.jeenath.tridel.response.ProductResponse;

import com.jeenath.tridel.service.IProductService;
import lombok.RequiredArgsConstructor;
import org.apache.tomcat.util.codec.binary.Base64;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.sql.rowset.serial.SerialBlob;
import java.io.IOException;
import java.math.BigDecimal;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/products")
@RequiredArgsConstructor
public class ProductController {

    private final IProductService productService;


    @PostMapping("/add/new-product")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<ProductResponse> addNewProduct(
            @RequestParam("photo") MultipartFile photo,
            @RequestParam("productType") String productType,
            @RequestParam("productName") String productName,
            @RequestParam("description") String description,
            @RequestParam("productPrice") BigDecimal productPrice) throws SQLException, IOException {
        Products savedProducts = productService.addNewProduct(photo, productType, productName,description,productPrice);
        ProductResponse response = new ProductResponse(savedProducts.getId(), savedProducts.getProductType(),
                savedProducts.getProductName(), savedProducts.getDescription(), savedProducts.getProductPrice());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/product/types")
    public List<String> getProductTypes() {

        return productService.getAllProductTypes();
    }

    @GetMapping("/all-products")
    public ResponseEntity<List<ProductResponse>> getAllProducts() throws SQLException {
        List<Products> products = productService.getAllProducts();
        List<ProductResponse> productRespons = new ArrayList<>();
        for (Products product : products) {
            byte[] photoBytes = productService.getProductPhotoByProductId(product.getId());
            if (photoBytes != null && photoBytes.length > 0) {
                String base64Photo = Base64.encodeBase64String(photoBytes);
                ProductResponse productResponse = getProductResponse(product);
                productResponse.setPhoto(base64Photo);
                productRespons.add(productResponse);
            }
        }
        return ResponseEntity.ok(productRespons);
    }

    @DeleteMapping("/delete/product/{productId}")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long productId){
        productService.deleteProduct(productId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @PutMapping("/update/{productId}")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<ProductResponse> updateProduct(@PathVariable Long productId,
                                                      @RequestParam(required = false)  String productType,
                                                         @RequestParam(required = false)  String productName,
                                                         @RequestParam(required = false)  String description,
                                                      @RequestParam(required = false) BigDecimal productPrice,
                                                      @RequestParam(required = false) MultipartFile photo) throws SQLException, IOException {
        byte[] photoBytes = photo != null && !photo.isEmpty() ?
                photo.getBytes() : productService.getProductPhotoByProductId(productId);
        Blob photoBlob = photoBytes != null && photoBytes.length >0 ? new SerialBlob(photoBytes): null;
        Products theProducts = productService.updateProduct(productId, productType, productName, description, productPrice, photoBytes);
        theProducts.setPhoto(photoBlob);
        ProductResponse productResponse = getProductResponse(theProducts);
        return ResponseEntity.ok(productResponse);
    }

    @GetMapping("/product/{productId}")
    public ResponseEntity<Optional<ProductResponse>> getProductById(@PathVariable Long productId){
        Optional<Products> theProduct = productService.getProductById(productId);
        return theProduct.map(product -> {
            ProductResponse productResponse = getProductResponse(product);
            return  ResponseEntity.ok(Optional.of(productResponse));
        }).orElseThrow(() -> new ResourceNotFoundException("Products not found"));
    }


    private ProductResponse getProductResponse(Products products) {

        byte[] photoBytes = null;
        Blob photoBlob = products.getPhoto();
        if (photoBlob != null) {
            try {
                photoBytes = photoBlob.getBytes(1, (int) photoBlob.length());
            } catch (SQLException e) {
                throw new PhotoRetrievalException("Error retrieving photo");
            }
        }
        return new ProductResponse(products.getId(),
                products.getProductType(), products.getProductName(),products.getDescription(),products.getProductPrice());
    }



}
