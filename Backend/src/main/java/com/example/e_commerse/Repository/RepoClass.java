package com.example.e_commerse.Repository;

import com.example.e_commerse.Model.Products;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RepoClass extends JpaRepository<Products , Integer> {

}
