import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/q6ysfxbdj.css';
import '../../css/d/d4i_p5nwz.css';
import '../../css/x/xgujsh3nd.css';
import '../../css/r/rv8l04xyj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="q6ysfxbdj"/><path class="d4i_p5nwz"/><path class="xgujsh3nd"/><path class="rv8l04xyj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:podcast-ai"} {...others} />);
}

export default Component;
