import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ipspieokj.css';
import '../../css/y/ynjw4jt7b.css';
import '../../css/m/muh2glplc.css';
import '../../css/z/z2o2f0bet.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ipspieokj"/><path class="ynjw4jt7b"/><path class="muh2glplc"/><path class="z2o2f0bet"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dribbble-outline"} {...others} />);
}

export default Component;
