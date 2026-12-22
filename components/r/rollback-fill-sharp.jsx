import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.wwz_lnbqr {
  fill: currentColor;
  d: path("M6.707 5.707L5.414 7H10a1 1 0 0 1 1 1v5h5a1 1 0 0 1 1 1v5h4a1 1 0 0 1 0 2h-5a1 1 0 0 1-1-1v-5h-5a1 1 0 0 1-1-1V9H5.414l1.293 1.293a.999.999 0 1 1-1.414 1.414l-3-3a1 1 0 0 1 0-1.414l3-3a.999.999 0 1 1 1.414 1.414");
}
</style><path class="wwz_lnbqr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:rollback-fill-sharp"} {...others} />);
}

export default Component;
