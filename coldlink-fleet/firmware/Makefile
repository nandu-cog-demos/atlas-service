CFLAGS ?= -std=c99 -Wall -Wextra -O0

test: test_controller
	./test_controller

test_controller: controller.c test_controller.c controller.h
	$(CC) $(CFLAGS) -o $@ controller.c test_controller.c

clean:
	rm -f test_controller
