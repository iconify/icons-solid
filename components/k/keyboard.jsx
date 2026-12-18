import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/r4vyndb6j.css';
import '../../css/p/p-qbwac8x.css';
import '../../css/d/d3gka7bex.css';
import '../../css/e/en_9yur0b.css';
import '../../css/r/rhn29xbjh.css';
import '../../css/t/tnmjox3uk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="r4vyndb6j"/><path class="p-qbwac8x"/><path class="d3gka7bex"/><path class="en_9yur0b"/><path class="rhn29xbjh"/><path class="tnmjox3uk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:keyboard"} {...others} />);
}

export default Component;
