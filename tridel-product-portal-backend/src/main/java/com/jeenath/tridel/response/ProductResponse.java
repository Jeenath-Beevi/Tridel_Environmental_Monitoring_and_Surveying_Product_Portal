package com.jeenath.tridel.response;

import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
public class ProductResponse {

    private Long id;
    private String productType;
    private String productName;
    private String description;
    private BigDecimal productPrice;
    private String photo;


    public ProductResponse(Long id, String productType, String productName, String description, BigDecimal productPrice) {
        this.id = id;
        this.productType = productType;
        this.productName = productName;
        this.description = description;
        this.productPrice = productPrice;
    }


}
