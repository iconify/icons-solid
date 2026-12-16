import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/frby3ilqy.css';
import '../../css/f/ftwe70brd.css';
import '../../css/e/e6qrcmbeg.css';
import '../../css/o/o8eq6co4v.css';
import '../../css/z/z3ru-dyvr.css';
import '../../css/x/xmvc4wbvb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="frby3ilqy wm-shadow"/><path class="ftwe70brd wm-k"/><path class="e6qrcmbeg wm-k"/><path class="o8eq6co4v wm-k"/><path class="wm-k z3ru-dyvr"/><path class="wm-k xmvc4wbvb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-gothic:signal-zero"} {...others} />);
}

export default Component;
