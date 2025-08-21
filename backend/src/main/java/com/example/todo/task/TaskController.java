package com.example.todo.task;

import com.example.todo.user.User;
import com.example.todo.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
public class TaskController {
    private final TaskService service;
    private final UserRepository userRepo;
    private final ExcelExportService excelExportService;

    private Long currentUserId(Authentication auth){
        String email = auth.getName();
        User u = userRepo.findByEmail(email).orElseThrow();
        return u.getId();
    }

    @GetMapping
    public List<Task> list(Authentication auth){
        return service.listForUser(currentUserId(auth));
    }

    @PostMapping
    public Task create(@RequestBody TaskCreate dto, Authentication auth){
        return service.create(currentUserId(auth), dto.title());
    }

    @PatchMapping("/{id}/toggle")
    public Task toggle(@PathVariable Long id, Authentication auth){
        return service.toggle(id, currentUserId(auth));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id, Authentication auth){
        service.delete(id, currentUserId(auth));
    }

    @GetMapping("/export")
    public ResponseEntity<byte[]> export(Authentication auth) throws IOException {
        var tasks = service.listForUser(currentUserId(auth));
        byte[] bytes = excelExportService.export(tasks);
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.parseMediaType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"));
        headers.set(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=tareas.xlsx");
        return new ResponseEntity<>(bytes, headers, HttpStatus.OK);
    }

    public record TaskCreate(String title) {}
}
