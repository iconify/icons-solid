import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.g97yptbso {
  fill: currentColor;
  d: path("M5 2h8c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v8a1 1 0 0 1-1 1h-4.586l2.293 2.293a.999.999 0 1 1-1.414 1.414L12 18.414l-3.293 3.293a.999.999 0 1 1-1.414-1.414L9.586 18H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1m8 2v5h5Z");
}
</style><path class="g97yptbso"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:file-presentation-fill-sharp"} {...others} />);
}

export default Component;
