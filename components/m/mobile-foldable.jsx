import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.wnzjdfb_v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M21 12v5.491a2 2 0 0 1-1.45 1.923l-5.415 1.548a1 1 0 0 1-.275.038h-3.72a1 1 0 0 1-.275-.038l-5.414-1.548A2 2 0 0 1 3 17.491V6.51a2 2 0 0 1 1.45-1.923l5.415-1.548A1 1 0 0 1 10.14 3h3.72a1 1 0 0 1 .275.038l5.414 1.548A2 2 0 0 1 21 6.509zM6 7h.01M12 3v18");
}
</style><path class="wnzjdfb_v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:mobile-foldable"} {...others} />);
}

export default Component;
