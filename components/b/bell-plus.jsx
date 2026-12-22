import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wfmf68bpo.css';
import '../../css/q/q_8ow_gll.css';
import '../../css/d/d0a8xdu7h.css';
import '../../css/k/kj4m1pobx.css';
import '../../css/q/qqxxjjbyq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="wfmf68bpo"/><path class="q_8ow_gll"/><path class="d0a8xdu7h"/><path class="kj4m1pobx"/><path class="qqxxjjbyq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:bell-plus"} {...others} />);
}

export default Component;
