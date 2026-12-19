import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vrbvpbc2h.css';
import '../../css/x/xtlt5qbhu.css';
import '../../css/n/nio-0lx6n.css';
import '../../css/j/jjogqknsf.css';
import '../../css/c/cir84wb_f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vrbvpbc2h"/><path class="xtlt5qbhu"/><path class="nio-0lx6n"/><path class="jjogqknsf"/><path class="cir84wb_f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-slash-outline"} {...others} />);
}

export default Component;
