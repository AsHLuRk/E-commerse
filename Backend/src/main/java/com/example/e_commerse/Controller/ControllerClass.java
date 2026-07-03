package com.example.e_commerse.Controller;

import java.util.*;
import com.example.e_commerse.Model.Products;
import com.example.e_commerse.Service.ServiceClass;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;


@CrossOrigin
@RestController
@RequestMapping("/api")
public class ControllerClass {

    ServiceClass serv;
    public ServiceClass getServ() {
        return serv;
    }
    @Autowired
    public void setServ(ServiceClass serv) {
        this.serv = serv;
    }

    @GetMapping("/products")
    public ResponseEntity<List<Products>> getProducts(){
        return new ResponseEntity<>(serv.getProducts(),HttpStatus.OK);
    }

    @GetMapping("/products/{id}")
    public Products getProductById(@PathVariable int id){
        return serv.getProductById(id);
    }

}
