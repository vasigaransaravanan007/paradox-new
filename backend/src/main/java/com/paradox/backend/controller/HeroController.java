package com.paradox.backend.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Allows React application on port 5173 to fetch data
public class HeroController {

    @GetMapping("/hero-data")
    public HeroData getHeroData() {
        return new HeroData(
            "every brand needs a story",
            "WHAT'S YOURS?",
            List.of("ABOUT", "WORK", "SERVICES"),
            "START",
            "START NOW"
        );
    }
}
