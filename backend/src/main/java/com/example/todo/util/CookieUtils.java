package com.example.todo.util;

import jakarta.servlet.http.Cookie;

public class CookieUtils {
    public static Cookie buildHttpOnlyCookie(String name, String value, int maxAgeSeconds){
        Cookie c = new Cookie(name, value);
        c.setHttpOnly(true);
        c.setSecure(false); // poner true si usas HTTPS
        c.setPath("/");
        c.setMaxAge(maxAgeSeconds);
        c.setAttribute("SameSite","Lax");
        return c;
    }
}
