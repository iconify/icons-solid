import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/t/t6ubzkb0q.css';
import '../../css/r/rtil_r3ug.css';
import '../../css/y/y80_e0xce.css';
import '../../css/q/q7j0vmh9z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="t6ubzkb0q"/><path class="rtil_r3ug"/><path class="y80_e0xce"/><path class="q7j0vmh9z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:more-square"} {...others} />);
}

export default Component;
