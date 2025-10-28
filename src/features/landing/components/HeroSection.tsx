"use client";

import { Button, Container, Group, Text } from "@mantine/core";
import Link from "next/link";
import { Dots } from "./Dots";
import classes from "./HeroSection.module.css";

export const HeroSection = () => {
  return (
    <div className={classes.wrapper}>
      <div className={classes.dotsContainer}>
        <Dots className={classes.dots} style={{ left: 0, top: 100 }} />
        <Dots className={classes.dots} style={{ left: 60, top: 100 }} />
        <Dots className={classes.dots} style={{ left: 200, top: 140 }} />
        <Dots className={classes.dots} style={{ right: 0, top: 200 }} />
        <Dots className={classes.dots} style={{ bottom: 0, right: 60 }} />
        <Dots className={classes.dots} style={{ bottom: 0, left: 60 }} />
        <Dots className={classes.dots} style={{ bottom: 0, left: 120 }} />
      </div>

      <Container size={700} className={classes.inner}>
        <h1 className={classes.title}>
          Create Unforgettable{" "}
          <Text
            component="span"
            variant="gradient"
            gradient={{ from: "green", to: "teal" }}
            inherit
          >
            Events
          </Text>{" "}
          with Ease
        </h1>

        <Text className={classes.description} c="dimmed">
          The all-in-one platform for organizing, managing, and growing your
          events. From intimate gatherings to large conferences, make every
          moment count.
        </Text>

        <Group className={classes.controls}>
          <Button
            component={Link}
            href="/create"
            size="xl"
            className={classes.control}
            variant="gradient"
            gradient={{ from: "green", to: "teal" }}
          >
            Create Your First Event
          </Button>
        </Group>
      </Container>
    </div>
  );
};
