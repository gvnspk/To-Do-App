package com.prasanna.taskflow.patterns;

import com.prasanna.taskflow.model.Task;
import java.util.*;
import java.util.concurrent.CopyOnWriteArrayList;

/**
 * Week 2: design patterns, each with interview talking points.
 * TODO(week-2): split each pattern into its own file as you study it,
 * and write the "when to use / trade-offs" notes in your learning log.
 */
public class Patterns {

    // SINGLETON — one config instance. Thread-safe via enum (best practice).
    public enum AppConfig {
        INSTANCE;
        private final Properties props = new Properties();
        public String get(String key) { return props.getProperty(key, ""); }
        public void set(String key, String value) { props.setProperty(key, value); }
    }

    // FACTORY — create notification channels without exposing classes.
    public interface NotificationChannel { void send(String message); }
    public static class EmailChannel implements NotificationChannel {
        public void send(String m) { System.out.println("EMAIL: " + m); }
    }
    public static class SmsChannel implements NotificationChannel {
        public void send(String m) { System.out.println("SMS: " + m); }
    }
    public static class ChannelFactory {
        public static NotificationChannel create(String type) {
            return switch (type.toLowerCase()) {
                case "email" -> new EmailChannel();
                case "sms" -> new SmsChannel();
                default -> throw new IllegalArgumentException("Unknown channel: " + type);
            };
        }
    }

    // STRATEGY — interchangeable priority-scoring algorithms.
    public interface PriorityStrategy { int score(Task task); }
    public static class UrgencyStrategy implements PriorityStrategy {
        public int score(Task t) { return t.getPriority().ordinal() * 10; }
    }
    public static class DueDateStrategy implements PriorityStrategy {
        public int score(Task t) {
            return t.getDueAt() == null ? 0 : (int) Math.max(0, 100 - java.time.Duration.between(
                    java.time.LocalDateTime.now(), t.getDueAt()).toHours());
        }
    }

    // OBSERVER — task events notify subscribers (basis for Kafka thinking in Week 14).
    public interface TaskObserver { void onTaskCompleted(Task task); }
    public static class TaskEventBus {
        private final List<TaskObserver> observers = new CopyOnWriteArrayList<>();
        public void subscribe(TaskObserver o) { observers.add(o); }
        public void publishCompleted(Task t) { observers.forEach(o -> o.onTaskCompleted(t)); }
    }

    // DECORATOR — add logging around a service without changing it.
    public interface TaskService { void complete(Task task); }
    public static class BasicTaskService implements TaskService {
        public void complete(Task t) { t.setStatus(Task.Status.DONE); }
    }
    public static class LoggingTaskService implements TaskService {
        private final TaskService delegate;
        public LoggingTaskService(TaskService delegate) { this.delegate = delegate; }
        public void complete(Task t) {
            System.out.println("Completing " + t.getTitle());
            delegate.complete(t);
            System.out.println("Done: " + t);
        }
    }

    // COMMAND — undoable actions.
    public interface Command { void execute(); void undo(); }
    public static class CompleteTaskCommand implements Command {
        private final Task task; private Task.Status previous;
        public CompleteTaskCommand(Task task) { this.task = task; }
        public void execute() { previous = task.getStatus(); task.setStatus(Task.Status.DONE); }
        public void undo() { task.setStatus(previous); }
    }

    // TEMPLATE METHOD — fixed report skeleton, variable steps.
    public abstract static class ReportGenerator {
        public final String generate(List<Task> tasks) {
            return header() + body(tasks) + footer();
        }
        protected abstract String header();
        protected abstract String body(List<Task> tasks);
        protected String footer() { return "\n-- end of report --"; }
    }

    // TODO(week-2): Adapter (legacy CSV import), Facade (TaskFlowFacade),
    // Abstract Factory, Proxy, Chain of Responsibility — add as you study.
}
