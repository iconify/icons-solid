import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/r/rmjh9_cmy.css';
import '../../css/f/fd45p8brd.css';
import '../../css/n/nkp-eeb4l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="rmjh9_cmy"/><path class="fd45p8brd wm-a"/><path class="nkp-eeb4l wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:shopping-cart-x-solid"} {...others} />);
}

export default Component;
