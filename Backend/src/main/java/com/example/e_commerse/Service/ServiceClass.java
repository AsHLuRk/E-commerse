package com.example.e_commerse.Service;


import com.example.e_commerse.Model.Products;
import com.example.e_commerse.Repository.RepoClass;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;
@Service
public class ServiceClass {
    public RepoClass getRepo() {
        return repo;
    }

    @Autowired
    public void setRepo(RepoClass repo) {
        this.repo = repo;
    }

    RepoClass repo;

    public List<Products> getProducts(){
        return repo.findAll();
    }

    public Products getProductById(int id){
        return repo.findById(id).orElse(new Products());
    }
}
