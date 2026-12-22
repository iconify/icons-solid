import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.f29hb555d {
  d: path("M13 8v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2H9a1 1 0 0 1 0-2h2V8a1 1 0 0 1 2 0");
}

.smzacip-c {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 2h8a5 5 0 0 1 5 5v13a1.616 1.616 0 0 1-2.342 1.447L16 20.118l-3.106 1.553a2 2 0 0 1-1.788 0L8 20.118l-2.658 1.329A1.618 1.618 0 0 1 3 20V7a5 5 0 0 1 5-5");
}
</style><g class="cuyn6tgcc"><path class="smzacip-c"/><path class="f29hb555d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:receipt-plus-bulk-round"} {...others} />);
}

export default Component;
