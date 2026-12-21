package com.prasanna.taskflow.streams;

import com.prasanna.taskflow.model.Task;
import java.util.*;
import java.util.stream.Collectors;

/** Week 3-4: collections, generics, lambdas, streams. TODO: add 30 stream exercises. */
public class TaskAnalytics {

    public Map<Task.Status, List<Task>> groupByStatus(List<Task> tasks) {
        return tasks.stream().collect(Collectors.groupingBy(Task::getStatus));
    }

    public Map<Boolean, List<Task>> partitionDone(List<Task> tasks) {
        return tasks.stream().collect(Collectors.partitioningBy(
                t -> t.getStatus() == Task.Status.DONE));
    }

    public List<Task> topPriorityTitles(List<Task> tasks, int n) {
        return tasks.stream()
                .sorted(Comparator.comparing(Task::getPriority).reversed())
                .limit(n)
                .toList();
    }

    public Map<Task.Priority, Long> countByPriority(List<Task> tasks) {
        return tasks.stream().collect(Collectors.groupingBy(
                Task::getPriority, Collectors.counting()));
    }

    // Generic repository (Week 3: generics, PECS)
    public static class Repository<T> {
        private final Map<Long, T> store = new HashMap<>();
        public void save(long id, T item) { store.put(id, item); }
        public Optional<T> find(long id) { return Optional.ofNullable(store.get(id)); }
        public List<T> findAll() { return new ArrayList<>(store.values()); }
    }
}
