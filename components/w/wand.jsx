import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jxh_rob3g.css';
import '../../css/a/a7zxiwbmc.css';
import '../../css/y/ylx2vbiji.css';
import '../../css/j/j4rqhccjy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="jxh_rob3g"/><path class="a7zxiwbmc"/><path class="ylx2vbiji"/><path class="j4rqhccjy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wand"} {...others} />);
}

export default Component;
