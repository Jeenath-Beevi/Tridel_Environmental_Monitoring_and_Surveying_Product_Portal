package com.jeenath.tridel.service;

import com.jeenath.tridel.exception.InternalServerException;
import com.jeenath.tridel.exception.ResourceNotFoundException;
import com.jeenath.tridel.model.Products;
import com.jeenath.tridel.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import javax.sql.rowset.serial.SerialBlob;
import java.io.IOException;
import java.math.BigDecimal;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ProductService implements IProductService {

    private final ProductRepository productRepository;

    @Override
    public Products addNewProduct(MultipartFile file, String productType, String productName, String description, BigDecimal productPrice) throws IOException, SQLException {
        Products products = new Products();
        products.setProductType(productType);
        products.setProductName(productName);
        products.setDescription(description);
        products.setProductPrice(productPrice);
        if (!file.isEmpty()){
            byte[] photoBytes = file.getBytes();
            Blob photoBlob = new SerialBlob(photoBytes);
            products.setPhoto(photoBlob);
        }
        return productRepository.save(products);
    }

    @Override
    public List<String> getAllProductTypes() {

        return productRepository.findDistinctType();
    }

    @Override
    public List<Products> getAllProducts() {

        return productRepository.findAll();
    }

    @Override
    public byte[] getProductPhotoByProductId(Long productId) throws SQLException {
        Optional<Products> theProduct = productRepository.findById(productId);
        if(theProduct.isEmpty()){
            throw new ResourceNotFoundException("Sorry, Products not found!");
        }
        Blob photoBlob = theProduct.get().getPhoto();
        if(photoBlob != null){
            return photoBlob.getBytes(1, (int) photoBlob.length());
        }
        return null;
    }

    @Override
    public void deleteProduct(Long productId) {
        Optional<Products> theProduct = productRepository.findById(productId);
        if(theProduct.isPresent()){
            productRepository.deleteById(productId);
        }
    }

    @Override
    public Products updateProduct(Long productId, String productType, String productName, String description, BigDecimal productPrice, byte[] photoBytes) {

        Products products = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Products not found"));
        if (productType != null) products.setProductType(productType);
        if (productType != null) products.setProductName(productName);
        if (productType != null) products.setDescription(description);
        if (productPrice != null) products.setProductPrice(productPrice);
        if (photoBytes != null && photoBytes.length > 0) {
            try {
                products.setPhoto(new SerialBlob(photoBytes));
            } catch (SQLException ex) {
                throw new InternalServerException("Error updating products");
            }
        }
        return productRepository.save(products);
    }

    @Override
    public Optional<Products> getProductById(Long productId) {

        return Optional.of(productRepository.findById(productId).get());
    }


}
