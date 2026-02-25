import { bench, describe } from "vitest";

interface Framework {
  id: number;
  name: string;
  likes: number;
  logo: string;
}

function generateFrameworks(count: number): Framework[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `framework-${i + 1}`,
    likes: Math.floor(Math.random() * 1000),
    logo: `/logos/framework-${i + 1}.svg`,
  }));
}

describe("framework data processing", () => {
  const frameworks = generateFrameworks(100);

  bench("sort frameworks by likes descending", () => {
    [...frameworks].sort((a, b) => b.likes - a.likes);
  });

  bench("filter frameworks with more than 500 likes", () => {
    frameworks.filter((f) => f.likes > 500);
  });

  bench("map framework names", () => {
    frameworks.map((f) => f.name);
  });

  bench("find framework by id", () => {
    frameworks.find((f) => f.id === 50);
  });

  bench("reduce total likes", () => {
    frameworks.reduce((sum, f) => sum + f.likes, 0);
  });
});

describe("string operations", () => {
  const template =
    "Vote for Your Favorite Web Framework - {{name}} has {{likes}} likes";

  bench("template string interpolation", () => {
    const name = "Astro";
    const likes = 42;
    `Vote for Your Favorite Web Framework - ${name} has ${likes} likes`;
  });

  bench("string replace templating", () => {
    template.replace("{{name}}", "Astro").replace("{{likes}}", "42");
  });
});
