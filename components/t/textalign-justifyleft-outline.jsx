import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mjojm_lhm.css';
import '../../css/r/r2lylrp2r.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/c/cse3kpz6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mjojm_lhm"/><path class="r2lylrp2r"/><path class="p5yhjj79m"/><path class="cse3kpz6v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-justifyleft-outline"} {...others} />);
}

export default Component;
