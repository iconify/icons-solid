import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ey58rtb6y {
  fill: currentColor;
  d: path("M9.236 3.832a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338M16 13h-3v2h6a1 1 0 0 1 1 1v2.267a2.001 2.001 0 1 1-2 0V17h-5v1.267a2.001 2.001 0 1 1-2 0V17H6v1.267a2.001 2.001 0 1 1-2 0V16a1 1 0 0 1 1-1h6v-2H8a1 1 0 0 1-1-1c0-1.078.822-1.857 1.724-2.309C9.725 9.191 10.889 9 12 9c1.478 0 3.445.39 4.449 1.576c.34.401.551.894.551 1.424a1 1 0 0 1-1 1");
}
</style><path class="ey58rtb6y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:network-user-fill-sharp"} {...others} />);
}

export default Component;
