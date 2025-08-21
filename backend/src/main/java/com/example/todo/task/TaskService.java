package com.example.todo.task;

import com.example.todo.user.User;
import com.example.todo.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskService {
    private final TaskRepository repo;
    private final UserRepository userRepo;

    public List<Task> listForUser(Long userId){
        return repo.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public Task create(Long userId, String title){
        User u = userRepo.findById(userId).orElseThrow();
        Task t = Task.builder().title(title).user(u).completed(false).build();
        return repo.save(t);
    }

    @Transactional
    public Task toggle(Long id, Long userId){
        Task t = repo.findById(id).orElseThrow();
        if (!t.getUser().getId().equals(userId)) throw new RuntimeException("Forbidden");
        t.setCompleted(!t.isCompleted());
        return t;
    }

    public void delete(Long id, Long userId){
        Task t = repo.findById(id).orElseThrow();
        if (!t.getUser().getId().equals(userId)) throw new RuntimeException("Forbidden");
        repo.delete(t);
    }
}
