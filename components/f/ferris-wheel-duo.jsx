import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/arvucubvr.css';
import '../../css/h/h9rhv7b7r.css';
import '../../css/g/gcn2q-ybr.css';
import '../../css/d/dtzrgd2_v.css';
import '../../css/w/ws4203bnx.css';
import '../../css/u/uxlxe02kk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="arvucubvr"/><path class="h9rhv7b7r"/><path class="gcn2q-ybr wm-a"/><path class="dtzrgd2_v"/><path class="wm-a ws4203bnx"/><path class="uxlxe02kk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ferris-wheel-duo"} {...others} />);
}

export default Component;
