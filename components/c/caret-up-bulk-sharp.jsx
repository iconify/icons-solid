import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.lg87i34kc {
  d: path("M11.293 9.293a1 1 0 0 1 1.414 0l4 4A1 1 0 0 1 16 15H8a1.002 1.002 0 0 1-.707-1.707ZM10.414 13h3.172L12 11.414Z");
}

.nzd89ly9o {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m7.293 13.293l4-4a1 1 0 0 1 1.414 0l4 4A1 1 0 0 1 16 15H8a1.002 1.002 0 0 1-.707-1.707");
}
</style><g class="cuyn6tgcc"><path class="nzd89ly9o"/><path class="lg87i34kc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:caret-up-bulk-sharp"} {...others} />);
}

export default Component;
