
import type { Primitive } from '../../utils';
import isBoolean from '../isBoolean';
import isNull from '../isNull';
import isNumber from '../isNumber';
import { isString } from '../isString';
import isUndefined from '../isUndefined';

/**
 * Функция проверяет, что тип аргумента - примитив (string | number | boolean | undefined | null)
 * Возвращает true/false
 *
 * @example
 * // returns true
 * isPrimitive(null);
 *
 * @example
 * // returns false
 * isPrimitive({});
 *
 * @param argument - Аргумент для проверки
 */
const isPrimitive = (argument: unknown): argument is Primitive =>
  isBoolean(argument) ||
  isNull(argument) ||
  isNumber(argument) ||
  isString(argument) ||
  isUndefined(argument);

export default isPrimitive;
