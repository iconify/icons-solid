import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zy6d6hgnd.css';
import '../../css/o/oomkjpbhb.css';
import '../../css/w/wu65xvbhm.css';
import '../../css/v/vvden3jvl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="zy6d6hgnd"/><path class="oomkjpbhb"/><path class="wu65xvbhm"/><path class="vvden3jvl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shopping-cart-plus"} {...others} />);
}

export default Component;
