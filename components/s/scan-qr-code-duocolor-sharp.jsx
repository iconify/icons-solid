import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.l0srflbyw {
  d: path("M3 7V3h4m10 0h4v4m0 10v4h-4M7 21H3v-4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zssgweaky {
  stroke-opacity: 0.4;
  d: path("M6 6h4v4H6Zm8 0h4v4h-4Zm-8 8h4v4H6Zm8 0h.01M17 17h.01");
}
</style><g class="nrj6p8qat"><path class="zssgweaky"/><path class="l0srflbyw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:scan-qr-code-duocolor-sharp"} {...others} />);
}

export default Component;
