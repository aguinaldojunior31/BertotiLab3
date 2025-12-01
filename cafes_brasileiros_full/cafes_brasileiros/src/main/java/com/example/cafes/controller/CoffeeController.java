package com.example.cafes.controller;

import com.example.cafes.model.Coffee;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.annotation.PostConstruct;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/coffees")
public class CoffeeController {

    private final Map<String, Coffee> coffees = new ConcurrentHashMap<>();

    @PostConstruct
    public void init() {
        // Cafés brasileiros com região
        addCoffee(new Coffee("Café Coado Mineiro", "Sudeste • Minas Gerais"));
        addCoffee(new Coffee("Café Paulista Tradicional", "Sudeste • São Paulo"));
        addCoffee(new Coffee("Café Carioca na Mesa de Bar", "Sudeste • Rio de Janeiro"));
        addCoffee(new Coffee("Café Nordestino com Rapadura", "Nordeste"));
        addCoffee(new Coffee("Café Sul de Minas Gourmet", "Sudeste • Minas Gerais"));
        addCoffee(new Coffee("Café do Cerrado Goiano", "Centro-Oeste • Goiás"));
        addCoffee(new Coffee("Café Capixaba da Montanha", "Sudeste • Espírito Santo"));
        addCoffee(new Coffee("Café da Serra Gaúcha", "Sul • Rio Grande do Sul"));
    }

    private Coffee addCoffee(Coffee coffee) {
        if (coffee.getId() == null || coffee.getId().isBlank()) {
            coffee.setId(UUID.randomUUID().toString());
        }
        if (coffee.getRegion() == null || coffee.getRegion().isBlank()) {
            coffee.setRegion("Brasil");
        }
        coffees.put(coffee.getId(), coffee);
        return coffee;
    }

    @GetMapping
    public List<Coffee> getAll() {
        return new ArrayList<>(coffees.values());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Coffee> getById(@PathVariable String id) {
        Coffee coffee = coffees.get(id);
        if (coffee == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(coffee);
    }

    @PostMapping
    public ResponseEntity<Coffee> create(@RequestBody Coffee coffee) {
        Coffee saved = addCoffee(coffee);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Coffee> update(@PathVariable String id, @RequestBody Coffee coffee) {
        Coffee existing = coffees.get(id);
        if (existing == null) return ResponseEntity.notFound().build();

        existing.setName(coffee.getName());
        if (coffee.getRegion() != null && !coffee.getRegion().isBlank()) {
            existing.setRegion(coffee.getRegion());
        }
        return ResponseEntity.ok(existing);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        Coffee removed = coffees.remove(id);
        if (removed == null) return ResponseEntity.notFound().build();
        return ResponseEntity.noContent().build();
    }
}
