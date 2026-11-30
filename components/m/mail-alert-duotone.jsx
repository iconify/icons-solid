import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dygg35yxe.css';
import '../../css/l/lluzddczp.css';
import '../../css/r/rhstsgbkl.css';
import '../../css/g/gth98fb_g.css';
import '../../css/p/pcskw214t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dygg35yxe"/><path class="lluzddczp"/><path class="rhstsgbkl"/><path class="gth98fb_g"/><path class="pcskw214t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mail-alert-duotone"} {...others} />);
}

export default Component;
