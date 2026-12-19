import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uzc8o1ozu.css';
import '../../css/v/vdz6-tb5k.css';
import '../../css/a/ai4jn_btu.css';
import '../../css/f/frplk0ben.css';
import '../../css/v/vs0y-6b-t.css';
import '../../css/r/ro1rzz60c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="uzc8o1ozu"/><path class="vdz6-tb5k"/><path class="ai4jn_btu"/><path class="frplk0ben"/><path class="vs0y-6b-t"/><path class="ro1rzz60c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:task-bold"} {...others} />);
}

export default Component;
