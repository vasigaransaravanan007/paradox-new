package com.paradox.backend.controller;

import java.util.List;

public record HeroData(
    String subtitle,
    String title,
    List<String> navItems,
    String navBtnText,
    String heroBtnText
) {}
