import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.k_v93ubdp {
  d: path("M7.393 5.053A5 5 0 0 1 17 7a1 1 0 0 1-2 0a2.998 2.998 0 0 0-4.962-2.269A3 3 0 0 0 9 7a1 1 0 0 1-2 0c0-.67.132-1.329.393-1.947");
}

.nghw7-bhg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 9a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z");
}
</style><g class="cuyn6tgcc"><path class="nghw7-bhg"/><path class="k_v93ubdp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:shopping-bag-bulk"} {...others} />);
}

export default Component;
