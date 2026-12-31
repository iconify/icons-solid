import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.qb3uprb8d {
  d: path("M6 8h12a1 1 0 0 1 0 2H6a1 1 0 0 1 0-2");
}

.v_3wzacvv {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 4h12a1 1 0 0 1 1 1v3.853l2.958 9.86A1 1 0 0 1 21 20h-7a1 1 0 0 1-.928-.629L12 16.693l-1.072 2.678A1 1 0 0 1 10 20H3a.997.997 0 0 1-.958-1.287L5 8.853V5a1 1 0 0 1 1-1");
}
</style><g class="cuyn6tgcc"><path class="v_3wzacvv"/><path class="qb3uprb8d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:shorts-bulk-sharp"} {...others} />);
}

export default Component;
