import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s2tminy_o.css';
import '../../css/v/vd8kpjbej.css';
import '../../css/t/tc-uuzbgi.css';
import '../../css/i/i2r6r2bou.css';
import '../../css/q/q1ewcab1c.css';
import '../../css/i/ipy0dcola.css';
import '../../css/p/p4z3j6bmt.css';
import '../../css/d/d6ed8ebnx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="s2tminy_o wm-k"/><path class="vd8kpjbej wm-deco"/><path class="tc-uuzbgi wm-k"/><path class="i2r6r2bou wm-k"/><path class="q1ewcab1c wm-shadow"/><path class="ipy0dcola wm-shine"/><path class="p4z3j6bmt wm-shine"/><path class="d6ed8ebnx wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:folder-archive"} {...others} />);
}

export default Component;
