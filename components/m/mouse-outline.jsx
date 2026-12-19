import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cilxpwbyj.css';
import '../../css/w/w80h16b1t.css';
import '../../css/r/rv5s6abpk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cilxpwbyj"/><path class="w80h16b1t"/><path class="rv5s6abpk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mouse-outline"} {...others} />);
}

export default Component;
