import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.v9907ia6w {
  fill: currentColor;
  d: path("M20 12q0 2.494-.587 4.656t-1.607 3.442L4 15.162V8.819l13.806-4.917q1.019 1.28 1.607 3.442T20 12");
}
</style><path class="v9907ia6w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"material-symbols-light:beam-high-sharp"} {...others} />);
}

export default Component;
