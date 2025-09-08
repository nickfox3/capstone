// src/main/java/com/example/Comic_Store/util/BCryptGen.java
package com.example.Comic_Store.util;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class BCryptGen {
    public static void main(String[] args) {
        System.out.println(new BCryptPasswordEncoder().encode("admin123"));
    }
}
