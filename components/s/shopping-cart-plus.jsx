import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/on07c_b4u.css';
import '../../css/d/dp-rf9bod.css';
import '../../css/w/wu65xvbhm.css';
import '../../css/v/vvden3jvl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="on07c_b4u"/><path class="dp-rf9bod"/><path class="wu65xvbhm"/><path class="vvden3jvl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shopping-cart-plus"} {...others} />);
}

export default Component;
