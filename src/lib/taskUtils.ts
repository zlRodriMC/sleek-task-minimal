/**
 * Normalizes a task name by:
 * - Converting to lowercase
 * - Removing extra whitespace
 * - Removing special characters and symbols
 * - Keeping only alphanumeric characters and spaces
 */
export function normalizeTaskName(taskName: string): string {
  return taskName
    .toLowerCase()
    .trim()
    .replace(/[^\w\s]/g, '') // Remove special characters, keep only word chars and spaces
    .replace(/\s+/g, ' ') // Replace multiple spaces with single space
    .trim();
}

/**
 * Checks if a task name already exists in the given tasks array
 * by comparing normalized versions
 */
export function isTaskNameDuplicate(newTaskName: string, existingTasks: Array<{ text: string }>): boolean {
  const normalizedNewName = normalizeTaskName(newTaskName);
  
  return existingTasks.some(task => 
    normalizeTaskName(task.text) === normalizedNewName
  );
}
