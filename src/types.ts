export type Vec3 = [number, number, number];
export type Vec4 = [number, number, number, number];
export type Matrix3x3 = [Vec3, Vec3, Vec3];
export type Matrix4x4 = [Vec4, Vec4, Vec4, Vec4];
export type Matrix = number[][];

export interface Quaternion {
  w: number;
  x: number;
  y: number;
  z: number;
}

export interface LocalizedString {
  en: string;
  zh: string;
}
