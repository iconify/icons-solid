import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f3ezcwbfp.css';
import '../../css/v/vbsbq4bno.css';
import '../../css/q/qzo1_cchm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="f3ezcwbfp"/><path class="vbsbq4bno"/><path class="qzo1_cchm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bus-bold"} {...others} />);
}

export default Component;
