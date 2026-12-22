import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.r9ncep_4c {
  fill: currentColor;
  d: path("M22 11H2c0-.286.122-.558.336-.747l1.999-1.778h.001l7-6.222a1 1 0 0 1 1.328 0L16 5.218V3a1 1 0 0 1 2 0v3.995l1.664 1.48l.001.001l1.999 1.777A1 1 0 0 1 22 11M9 22H5a1 1 0 0 1-1-1v-8h16v8a1 1 0 0 1-1 1h-4v-6a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1Z");
}
</style><path class="r9ncep_4c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cabin-alt-fill-sharp"} {...others} />);
}

export default Component;
