package com.example.todo.auth;

import com.example.todo.security.JwtService;
import com.example.todo.user.User;
import com.example.todo.user.UserRepository;
import com.example.todo.user.UserService;
import com.example.todo.util.CookieUtils;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthenticationManager authManager;
    private final JwtService jwtService;
    private final UserService userService;
    private final UserRepository userRepo;
    private final PasswordEncoder encoder;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest req, HttpServletResponse res){
        User u = userService.register(req.getName(), req.getEmail(), req.getPassword());
        String token = jwtService.generate(u.getEmail());
        Cookie cookie = CookieUtils.buildHttpOnlyCookie("token", token, (int)(30*24*60*60));
        res.addCookie(cookie);
        return ResponseEntity.ok(new AuthResponse("Registrado"));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest req, HttpServletResponse res){
        Authentication authentication = authManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.getEmail(), req.getPassword()));
        SecurityContextHolder.getContext().setAuthentication(authentication);
        String token = jwtService.generate(req.getEmail());
        Cookie cookie = CookieUtils.buildHttpOnlyCookie("token", token, (int)(30*24*60*60));
        res.addCookie(cookie);
        return ResponseEntity.ok(new AuthResponse("Autenticado"));
    }

    @PostMapping("/logout")
    public ResponseEntity<AuthResponse> logout(HttpServletResponse res){
        Cookie cookie = CookieUtils.buildHttpOnlyCookie("token", "", 0);
        res.addCookie(cookie);
        return ResponseEntity.ok(new AuthResponse("Sesión cerrada"));
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(Authentication auth){
        if (auth==null) return ResponseEntity.status(401).build();
        User u = userRepo.findByEmail(auth.getName()).orElseThrow();
        return ResponseEntity.ok(new UserDTO(u.getId(), u.getName(), u.getEmail()));
    }

    public record UserDTO(Long id, String name, String email){}
}
