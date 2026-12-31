import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.rzp1fkb4k {
  fill: currentColor;
  d: path("M6 7V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3Zm-.387 2h3.3l-1 12H3a1.002 1.002 0 0 1-.949-1.316Zm8.467 12H9.92l1-12h2.16Zm1.84-2l-.833-10h3.3l3.562 10.684A1.002 1.002 0 0 1 21 21h-4.913Z");
}
</style><path class="rzp1fkb4k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:skirt-fill-sharp"} {...others} />);
}

export default Component;
