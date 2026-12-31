import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.a7-yu901e {
  stroke-opacity: 0.4;
  d: path("M4 15a17 17 0 0 1 17 .58V20c-2.82-1.32-5.89-2-9-2s-6.18.68-9 2v-4.42c.33-.21.66-.4 1-.58");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xaho6ippa {
  d: path("M4 15v-1a8 8 0 1 1 16 0v1M12 4v2");
}
</style><g class="nrj6p8qat"><path class="a7-yu901e"/><path class="xaho6ippa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cap-duocolor-sharp"} {...others} />);
}

export default Component;
