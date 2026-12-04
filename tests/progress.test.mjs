import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import {
    normalizeProgress,
    readProgress,
    writeProgress
} from "../src/lib/progress.ts";

const originalWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
afterEach(() => {
    if (originalWindow) {
        Object.defineProperty(globalThis, "window", originalWindow);
    } else {
        delete globalThis.window;
    }
});

const mockStorage = (entries = []) => {
    const data = new Map(entries);
    Object.defineProperty(globalThis, "window", {
        configurable: true,
        value: {
            localStorage: {
                getItem: (key) => data.get(key) ?? null,
                setItem: (key, value) => data.set(key, value)
            }
        }
    });
    return data;
};

const items = [
    { id: "with-hyphen", data: { name: "Simple" } },
    {
        id: "parent",
        data: { name: "Complex", subTasks: [{ id: "a" }, { id: "b" }] }
    }
];

test("existing saves load without writes; duplicates are removed", () => {
    const saved = '["with-hyphen","with-hyphen","a"]';
    const data = mockStorage([["completed-hard", saved]]);
    assert.deepEqual(readProgress("hard"), ["with-hyphen", "a"]);
    assert.equal(data.get("completed-hard"), saved);
    assert.deepEqual(readProgress("easy"), []);
    assert.equal(data.has("completed-easy"), false);
});

test("invalid saves are rejected and left untouched", () => {
    for (const saved of ["", "broken", "null", "{}", '"text"', '["a",1]']) {
        const data = mockStorage([["completed-hard", saved]]);
        assert.equal(readProgress("hard"), null);
        assert.equal(data.get("completed-hard"), saved);
    }
});

test("storage access and write failures do not throw", () => {
    mockStorage();
    window.localStorage.setItem = () => {
        throw new Error("Quota exceeded");
    };
    assert.equal(writeProgress("hard", ["a"]), false);
    Object.defineProperty(window, "localStorage", {
        get() {
            throw new Error("Access denied");
        }
    });
    assert.equal(readProgress("hard"), null);
    assert.equal(writeProgress("hard", ["a"]), false);
});

test("progress survives reload and stays separate by category", () => {
    mockStorage();
    assert.equal(writeProgress("hard", ["a"]), true);
    assert.equal(writeProgress("easy", ["with-hyphen"]), true);
    assert.deepEqual(readProgress("hard"), ["a"]);
    assert.deepEqual(readProgress("easy"), ["with-hyphen"]);
    assert.deepEqual(readProgress("hard"), ["a"]);
});

test("only current IDs remain; parent completion follows subtasks", () => {
    assert.deepEqual(
        normalizeProgress(
            ["removed", "with-hyphen", "with-hyphen", "a", "b"],
            items
        ),
        ["with-hyphen", "a", "b", "parent"]
    );
    assert.deepEqual(normalizeProgress(["parent", "a"], items), ["a"]);
    assert.deepEqual(normalizeProgress(["parent"], items), []);
    assert.deepEqual(normalizeProgress(["a"], []), []);
});

test("new subtasks invalidate an old completed parent", () => {
    const updatedItems = [
        {
            id: "parent",
            data: {
                name: "Complex",
                subTasks: [{ id: "a" }, { id: "b" }, { id: "c" }]
            }
        }
    ];
    assert.deepEqual(normalizeProgress(["parent", "a", "b"], updatedItems), [
        "a",
        "b"
    ]);
});
