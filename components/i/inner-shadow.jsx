import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.x83tn_yqi {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm17.732-1H5a1 1 0 0 0-1 1v15.732M21 5H6a1 1 0 0 0-1 1v15M21 6H7.5A1.5 1.5 0 0 0 6 7.5V21M21 7H9a2 2 0 0 0-2 2v12");
}
</style><path class="x83tn_yqi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:inner-shadow"} {...others} />);
}

export default Component;
