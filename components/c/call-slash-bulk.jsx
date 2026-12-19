import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aciymbc4v.css';
import '../../css/t/t_5q4ydgh.css';
import '../../css/q/q-l93-bwv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="aciymbc4v"/><path class="t_5q4ydgh"/><path class="q-l93-bwv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:call-slash-bulk"} {...others} />);
}

export default Component;
