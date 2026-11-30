import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/te7x-cors.css';
import '../../css/s/s_yof_rks.css';
import '../../css/f/f60a2-zrm.css';
import '../../css/b/b91vdzb1v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="te7x-cors"/><path class="s_yof_rks"/><path class="f60a2-zrm"/><path class="b91vdzb1v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:modem"} {...others} />);
}

export default Component;
