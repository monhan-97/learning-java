package com.example.lesson02;
import static org.junit.jupiter.api.Assertions.assertEquals;
import org.junit.jupiter.api.Test;

public class GreetingTest {

    @Test
    public void testGreet() {
      assertEquals("Hello, Maven!", Greeting.greet("Maven"));
    }

}
