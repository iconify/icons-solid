import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.m_0ictbks {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 22a1 1 0 0 1-1-1V8.123a5 5 0 0 1 3.787-4.851l4-1A1.783 1.783 0 0 1 15 4v17a1 1 0 0 1-1 1Z");
}

.nzr0b1_ma {
  d: path("M13 5a1 1 0 0 1 1-1a5 5 0 0 1 3.536 1.464A4.97 4.97 0 0 1 19 9v11h2a1 1 0 0 1 0 2h-3a1 1 0 0 1-1-1V9c0-1.272-.8-2.407-2-2.83V21a1 1 0 0 1-1 1H3a1 1 0 0 1 0-2h10Zm-3 6h.01a1 1 0 0 1 0 2H10a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="m_0ictbks"/><path class="nzr0b1_ma"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:door-open-bulk-round"} {...others} />);
}

export default Component;
