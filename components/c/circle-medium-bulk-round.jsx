import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.dbcvj1cqc {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 12a7 7 0 1 1 14 0a7 7 0 0 1-14 0");
}

.vnth48z-n {
  d: path("M5.551 9.275a7 7 0 0 1 9.173-3.723a7 7 0 0 1 3.724 9.172A7 7 0 0 1 5.551 9.275m1.842 4.671a5 5 0 1 0 9.212-3.892a5 5 0 0 0-9.212 3.892");
}
</style><g class="cuyn6tgcc"><path class="dbcvj1cqc"/><path class="vnth48z-n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:circle-medium-bulk-round"} {...others} />);
}

export default Component;
