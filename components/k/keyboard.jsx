import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/ufigzwndf.css';
import '../../css/e/e2y7clkqz.css';
import '../../css/n/na52ksbna.css';
import '../../css/l/lha4ribbe.css';
import '../../css/c/cm03scg9v.css';
import '../../css/p/papxxvb7r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ufigzwndf"/><path class="e2y7clkqz"/><path class="na52ksbna"/><path class="lha4ribbe"/><path class="cm03scg9v"/><path class="papxxvb7r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:keyboard"} {...others} />);
}

export default Component;
