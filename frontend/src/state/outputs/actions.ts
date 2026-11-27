import { createAction, props } from '@ngrx/store';
import { nameSpace, MatrixInput, Vec3Input, QuatInput, ShearInput } from './consts';

export const setIncMatrix = createAction(
  `[${nameSpace}] setIncMatrix`,
  props<MatrixInput>()
);

export const setIncTranslation = createAction(
  `[${nameSpace}] setIncTranslation`,
  props<Vec3Input>()
);

export const setIncTranslationX = createAction(
  `[${nameSpace}] setIncTranslationX`,
  props<{ value: number }>()
);

export const setIncTranslationY = createAction(
  `[${nameSpace}] setIncTranslationY`,
  props<{ value: number }>()
);

export const setIncTranslationZ = createAction(
  `[${nameSpace}] setIncTranslationZ`,
  props<{ value: number }>()
);

export const setIncScale = createAction(
  `[${nameSpace}] setIncScale`,
  props<Vec3Input>()
);

export const setIncScaleX = createAction(
  `[${nameSpace}] setIncScaleX`,
  props<{ value: number }>()
);

export const setIncScaleY = createAction(
  `[${nameSpace}] setIncScaleY`,
  props<{ value: number }>()
);

export const setIncScaleZ = createAction(
  `[${nameSpace}] setIncScaleZ`,
  props<{ value: number }>()
);

export const rotateIncBy = createAction(
  `[${nameSpace}] rotateIncBy`,
  props<QuatInput>()
);

export const shearIncBy = createAction(
  `[${nameSpace}] shearIncBy`,
  props<ShearInput>()
);

export const dry = createAction(`[${nameSpace}] dry`);

export const flipAxis = createAction(
  `[${nameSpace}] flipAxis`,
  props<{
    axis: 'x' | 'y' | 'z'
  }>()
)
