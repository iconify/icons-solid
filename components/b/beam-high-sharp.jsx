import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.i-ipr9b3r {
  fill: currentColor;
  d: path("M21 12q0 2.725-.712 5.175t-1.963 4L3 15.7V8.3l15.325-5.475q1.25 1.55 1.963 4T21 12");
}
</style><path class="i-ipr9b3r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"material-symbols:beam-high-sharp"} {...others} />);
}

export default Component;
