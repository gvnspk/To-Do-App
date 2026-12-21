package com.prasanna.taskflow.model;

import java.time.LocalDateTime;
import java.util.Objects;

/**
 * Week 1-2: OOP pillars + Builder pattern.
 * Encapsulation: private fields, controlled access.
 * TODO(week-1): add validation in setters; TODO(week-2): equals/hashCode contract.
 */
public class Task {
    public enum Status { TODO, IN_PROGRESS, DONE }
    public enum Priority { LOW, MEDIUM, HIGH, CRITICAL }

    private final long id;
    private String title;
    private String description;
    private Status status;
    private Priority priority;
    private final LocalDateTime createdAt;
    private LocalDateTime dueAt;

    private Task(Builder b) {
        this.id = b.id;
        this.title = Objects.requireNonNull(b.title, "title required");
        this.description = b.description;
        this.status = b.status;
        this.priority = b.priority;
        this.createdAt = LocalDateTime.now();
        this.dueAt = b.dueAt;
    }

    public static class Builder {
        private long id;
        private String title;
        private String description = "";
        private Status status = Status.TODO;
        private Priority priority = Priority.MEDIUM;
        private LocalDateTime dueAt;

        public Builder id(long id) { this.id = id; return this; }
        public Builder title(String title) { this.title = title; return this; }
        public Builder description(String d) { this.description = d; return this; }
        public Builder status(Status s) { this.status = s; return this; }
        public Builder priority(Priority p) { this.priority = p; return this; }
        public Builder dueAt(LocalDateTime dueAt) { this.dueAt = dueAt; return this; }
        public Task build() { return new Task(this); }
    }

    public long getId() { return id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = Objects.requireNonNull(title); }
    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }
    public Priority getPriority() { return priority; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getDueAt() { return dueAt; }

    @Override public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Task other)) return false;
        return id == other.id;
    }
    @Override public int hashCode() { return Long.hashCode(id); }
    @Override public String toString() {
        return "Task{id=%d, title='%s', status=%s, priority=%s}".formatted(id, title, status, priority);
    }
}
