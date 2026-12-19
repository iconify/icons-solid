import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/owglm-b0v.css';
import '../../css/g/gai_qtesb.css';
import '../../css/i/inqyg9bjh.css';
import '../../css/p/p28n9_bck.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="owglm-b0v"/><path class="gai_qtesb"/><path class="inqyg9bjh"/><path class="p28n9_bck"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-dashboard-bold"} {...others} />);
}

export default Component;
