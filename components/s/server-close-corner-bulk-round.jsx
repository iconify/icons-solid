import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.k226yobrx {
  d: path("M7 8a1 1 0 1 1 0-2a1 1 0 0 1 0 2m11 8.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414ZM7 18a1 1 0 1 1 0-2a1 1 0 0 1 0 2");
}

.m0qt7xb-r {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 3h12a4 4 0 0 1 0 8H6a4 4 0 0 1 0-8m7 13.019V20a1 1 0 0 1-1 1H6a4 4 0 0 1 0-8h6.53a1 1 0 0 1 .866 1.499a3.04 3.04 0 0 0-.396 1.52");
}
</style><g class="cuyn6tgcc"><path class="m0qt7xb-r"/><path class="k226yobrx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:server-close-corner-bulk-round"} {...others} />);
}

export default Component;
