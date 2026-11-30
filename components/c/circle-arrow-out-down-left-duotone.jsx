import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ufi2f0_ka.css';
import '../../css/a/a3hbecbxx.css';
import '../../css/d/d_sts8kwb.css';
import '../../css/t/tzkuq4bgt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ufi2f0_ka"/><path class="a3hbecbxx"/><path class="d_sts8kwb"/><path class="tzkuq4bgt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:circle-arrow-out-down-left-duotone"} {...others} />);
}

export default Component;
