import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/p0annkkat.css';
import '../../css/j/j3680mbjf.css';
import '../../css/w/wx5xgen5g.css';
import '../../css/b/b4sb7p41d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="p0annkkat"/><path class="j3680mbjf"/><path class="wx5xgen5g"/><path class="b4sb7p41d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-bubble"} {...others} />);
}

export default Component;
