import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.mioext22x {
  stroke-opacity: 0.4;
  d: path("m3 5l6 6h6l6-6M8 15h.01M12 15h.01M16 15h.01");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ztrhk2p1s {
  d: path("M12 19H3V5h18v14z");
}
</style><g class="nrj6p8qat"><path class="mioext22x"/><path class="ztrhk2p1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:mail-dots-duocolor-sharp"} {...others} />);
}

export default Component;
