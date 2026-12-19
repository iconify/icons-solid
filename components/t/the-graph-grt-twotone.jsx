import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/x/xrtmn5bbs.css';
import '../../css/q/qhxtvdh8q.css';
import '../../css/m/me6q80gxw.css';
import '../../css/j/jrai67aqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="xrtmn5bbs"/><path class="qhxtvdh8q"/><path class="me6q80gxw"/><path class="jrai67aqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:the-graph-grt-twotone"} {...others} />);
}

export default Component;
