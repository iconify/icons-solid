import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xhi-q4sjz.css';
import '../../css/y/ymk2k-bvw.css';
import '../../css/a/api6f5bww.css';
import '../../css/e/emsrw3n8u.css';
import '../../css/q/q3-x-bb3k.css';
import '../../css/q/q1npuxbnx.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xhi-q4sjz"/><path class="ymk2k-bvw"/><path class="api6f5bww"/><path class="emsrw3n8u"/><path class="q3-x-bb3k"/><path class="q1npuxbnx"/><path class="sxs-rfblv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:webhook-off"} {...others} />);
}

export default Component;
