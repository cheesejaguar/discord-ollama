import { beforeEach, describe, expect, it } from 'vitest'
import { Queue } from '../src/queues/queue.js'

describe('Queue Structure', () => {
    let queue: Queue<string>

    beforeEach(() => {
        queue = new Queue<string>(2)
    })

    it('creates a new queue', () => {
        expect(new Queue<string>()).toBeInstanceOf(Queue)
    })

    it('accepts a specific capacity', () => {
        expect(queue.capacity).toBe(2)
    })

    it('adds an item to the queue', () => {
        queue.enqueue('hello')
        expect(queue.size()).toBe(1)
    })

    it('adds multiple items to the queue', () => {
        queue.enqueue('hello')
        queue.enqueue('world')
        expect(queue.size()).toBe(2)
    })

    it('evicts the oldest item when the queue is full', () => {
        queue.setQueue(['hello', 'world'])
        queue.enqueue('!')
        expect(queue.getItems()).toEqual(['world', '!'])
    })

    it('returns all items in the queue', () => {
        queue.setQueue(['hello', 'world'])
        expect(queue.getItems()).toEqual(['hello', 'world'])
    })

    it('removes the newest item from the queue', () => {
        queue.setQueue(['hello', 'world'])
        expect(queue.removeLast()).toBe('world')
        expect(queue.getItems()).toEqual(['hello'])
    })

    it('removes the oldest item from the queue', () => {
        queue.setQueue(['hello', 'world'])
        expect(queue.dequeue()).toBe('hello')
        expect(queue.getItems()).toEqual(['world'])
    })

    it('returns an empty array when the queue is empty', () => {
        expect(queue.getItems()).toEqual([])
    })
})
