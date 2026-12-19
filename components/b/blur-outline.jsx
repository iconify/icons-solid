import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ojjz_63hr.css';
import '../../css/h/h0dlb6dua.css';
import '../../css/i/itny3mbbj.css';
import '../../css/x/x-u9yrqwa.css';
import '../../css/u/uzef0dwjw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ojjz_63hr"/><path class="h0dlb6dua"/><path class="itny3mbbj"/><path class="x-u9yrqwa"/><path class="uzef0dwjw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:blur-outline"} {...others} />);
}

export default Component;
