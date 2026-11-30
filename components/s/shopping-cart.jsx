import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/knibmmbfq.css';
import '../../css/f/ff4i9bbth.css';
import '../../css/p/p26ix-97e.css';
import '../../css/c/cr6l0t9bv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="knibmmbfq"/><path class="ff4i9bbth"/><path class="p26ix-97e"/><path class="cr6l0t9bv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shopping-cart"} {...others} />);
}

export default Component;
