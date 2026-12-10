import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":20,"height":20};
const content = `<style>.phq87qh_x {
  fill: currentColor;
  d: path("M13 2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3zM5.788 16.588c.337.257.756.412 1.212.412h6a2 2 0 0 0 2-2V5c0-.271-.055-.53-.153-.766zM7 3a2 2 0 0 0-2 2v10c0 .27.054.528.151.764L14.21 3.41A2 2 0 0 0 13 3z");
}
</style><path class="phq87qh_x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:rectangle-portrait-slash-20-regular"} {...others} />);
}

export default Component;
