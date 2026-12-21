package com.prasanna.taskflow.controller;

// Week 10: REST API. Scaffold — implement with the service/repository layers.
// TODO(week-10): DTOs + validation, @ControllerAdvice error handling (RFC 7807),
// pagination, idempotency keys. TODO(week-11): JWT security on these endpoints.

// import jakarta.validation.Valid;
// import org.springframework.web.bind.annotation.*;
// import java.util.List;
//
// @RestController
// @RequestMapping("/api/tasks")
// public class TaskController {
//     private final TaskService service;
//     public TaskController(TaskService service) { this.service = service; }
//
//     @GetMapping public List<TaskDto> list() { return service.list(); }
//     @PostMapping public TaskDto create(@Valid @RequestBody CreateTaskRequest req) {
//         return service.create(req);
//     }
//     @PatchMapping("/{id}/complete") public TaskDto complete(@PathVariable long id) {
//         return service.complete(id); // publishes TaskCompleted event (Week 14: Kafka)
//     }
// }
public class TaskController { }
