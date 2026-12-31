import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.g15h05zst {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16.472 22H7.528a3 3 0 0 1-2.895-2.211l-2.247-8.24a3 3 0 0 1 1.053-3.157l6.719-5.226a3 3 0 0 1 3.684 0l6.719 5.226a3 3 0 0 1 1.053 3.157l-2.247 8.24A3 3 0 0 1 16.472 22");
}

.zxsd0abvf {
  d: path("M10.707 10.293L12 11.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L13.414 13l1.293 1.293a.999.999 0 1 1-1.414 1.414L12 14.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L10.586 13l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="g15h05zst"/><path class="zxsd0abvf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:pentagon-close-bulk"} {...others} />);
}

export default Component;
