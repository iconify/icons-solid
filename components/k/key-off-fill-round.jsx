import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.srbq-g2ev {
  fill: currentColor;
  d: path("m13.293 9.293l7-7a.999.999 0 1 1 1.414 1.414L20.414 5l1.293 1.293a.999.999 0 1 1-1.414 1.414L19 6.414L17.414 8l1.293 1.293a.999.999 0 1 1-1.414 1.414L16 9.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414m-10.586-6l18 18a.999.999 0 1 1-1.414 1.414l-5.429-5.428a6.001 6.001 0 1 1-7.143-7.143L1.293 4.707a.999.999 0 1 1 1.414-1.414");
}
</style><path class="srbq-g2ev"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:key-off-fill-round"} {...others} />);
}

export default Component;
