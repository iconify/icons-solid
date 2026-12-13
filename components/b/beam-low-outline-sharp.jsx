import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.wan26d0vh {
  fill: currentColor;
  d: path("m5 13.925l13.975-.875q.025-.25.025-.513v-1.074q0-.263-.025-.513L5 10.075zm-2 2.15v-8.15L20.8 9.05q.125.9.163 1.663T21 12t-.038 1.288t-.162 1.662zm2-2.15v-3.85z");
}
</style><path class="wan26d0vh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"material-symbols:beam-low-outline-sharp"} {...others} />);
}

export default Component;
