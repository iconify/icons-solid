import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/on07c_b4u.css';
import '../../css/s/sfmrl_bqa.css';
import '../../css/w/wu65xvbhm.css';
import '../../css/l/lxln79w7n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="on07c_b4u"/><path class="sfmrl_bqa"/><path class="wu65xvbhm"/><path class="lxln79w7n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shopping-cart-minus"} {...others} />);
}

export default Component;
