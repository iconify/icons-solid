import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ep04ajbll.css';
import '../../css/q/qsu9n_98r.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/e/e-3fufbxq.css';
import '../../css/l/lqgmawxxz.css';
import '../../css/j/j835zw5-z.css';
import '../../css/q/q7kpryb3v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ep04ajbll"/><path class="qsu9n_98r"/><path class="a8cyhwbdj"/><path class="e-3fufbxq"/><path class="lqgmawxxz"/><path class="j835zw5-z"/><path class="q7kpryb3v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:calendar-plus-duotone"} {...others} />);
}

export default Component;
