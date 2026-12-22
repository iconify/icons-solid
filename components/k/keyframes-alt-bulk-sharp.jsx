import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.j45ep-c7e {
  d: path("m12.707 7.293l4 4a1 1 0 0 1 0 1.414l-4 4a.999.999 0 1 1-1.414-1.414L14.586 12l-3.293-3.293a.999.999 0 1 1 1.414-1.414m6 0l4 4a1 1 0 0 1 0 1.414l-4 4a.999.999 0 1 1-1.414-1.414L20.586 12l-3.293-3.293a1 1 0 0 1 1.414-1.414");
}

.ro9j1actf {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m6.707 7.293l4 4a1 1 0 0 1 0 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 0 1 0-1.414l4-4a.997.997 0 0 1 1.414 0");
}
</style><g class="cuyn6tgcc"><path class="ro9j1actf"/><path class="j45ep-c7e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:keyframes-alt-bulk-sharp"} {...others} />);
}

export default Component;
