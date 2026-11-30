import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/q/qqzww5fdw.css';
import '../../css/g/gfy1lkcbj.css';
import '../../css/q/qgcimfbjv.css';
import '../../css/h/hhl6m7h4m.css';
import '../../css/n/n73pbuwgr.css';
import '../../css/z/z1_2f3d9v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="qqzww5fdw"/><path class="gfy1lkcbj"/><path class="qgcimfbjv"/><path class="hhl6m7h4m"/><path class="n73pbuwgr"/><path class="z1_2f3d9v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:git-pull-request-closed-duotone"} {...others} />);
}

export default Component;
