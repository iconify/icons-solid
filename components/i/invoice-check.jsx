import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ibznjt6ts.css';
import '../../css/x/xfatjbbob.css';
import '../../css/d/dygl0op_e.css';
import '../../css/m/muj6r6b8x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ibznjt6ts"/><path class="xfatjbbob"/><path class="dygl0op_e"/><path class="muj6r6b8x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:invoice-check"} {...others} />);
}

export default Component;
