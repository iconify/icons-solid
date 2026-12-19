import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cvxyg5bxb.css';
import '../../css/h/hxw-ktbek.css';
import '../../css/r/rd_ab4gsw.css';
import '../../css/y/yexiweb4m.css';
import '../../css/o/oxs6kibad.css';
import '../../css/f/ft17ybc-g.css';
import '../../css/o/oy1i2jpmy.css';
import '../../css/u/u-_g4c9ec.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cvxyg5bxb"/><path class="hxw-ktbek"/><path class="rd_ab4gsw"/><path class="yexiweb4m"/><path class="oxs6kibad"/><path class="ft17ybc-g"/><path class="oy1i2jpmy"/><path class="u-_g4c9ec"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:courthouse-outline"} {...others} />);
}

export default Component;
