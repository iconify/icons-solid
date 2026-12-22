import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.okmbkkb8r {
  stroke-opacity: 0.4;
  d: path("M10 12a1 1 0 0 0-1 1v1l-1 1l1 1v1a1 1 0 0 0 1 1m4-6a1 1 0 0 1 1 1v1l1 1l-1 1v1a1 1 0 0 1-1 1");
}

.tfi6fcbzc {
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4");
}
</style><g class="nrj6p8qat"><path class="okmbkkb8r"/><path class="tfi6fcbzc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:file-braces-duocolor-round"} {...others} />);
}

export default Component;
