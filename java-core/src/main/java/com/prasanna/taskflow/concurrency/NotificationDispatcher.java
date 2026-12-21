package com.prasanna.taskflow.concurrency;

import java.util.concurrent.*;

/** Week 5: executors, CompletableFuture, virtual threads. */
public class NotificationDispatcher implements AutoCloseable {
    private final ExecutorService pool = Executors.newFixedThreadPool(4);
    // TODO(week-5): compare with Executors.newVirtualThreadPerTaskExecutor()

    public CompletableFuture<String> dispatchAsync(String channel, String message) {
        return CompletableFuture.supplyAsync(() -> {
            // simulate send latency
            try { Thread.sleep(100); } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
            return channel + " sent: " + message;
        }, pool);
    }

    // TODO(week-5): producer-consumer with BlockingQueue; deadlock demo + fix.
    @Override public void close() { pool.shutdown(); }
}
