import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o_qphnb8w.css';
import '../../css/y/yahr-3bek.css';
import '../../css/s/ssq5msbfd.css';
import '../../css/u/ud5_ya1is.css';
import '../../css/p/pm4cvlhob.css';
import '../../css/g/g82h9sb_i.css';
import '../../css/l/lbomothhx.css';
import '../../css/w/wyo6qccts.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="o_qphnb8w"/><path class="yahr-3bek"/><path class="ssq5msbfd"/><path class="ud5_ya1is"/><path class="pm4cvlhob"/><path class="g82h9sb_i"/><path class="lbomothhx"/><path class="wyo6qccts"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:axis-3d-duotone"} {...others} />);
}

export default Component;
