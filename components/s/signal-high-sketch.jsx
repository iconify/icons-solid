import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/fn1uedc3w.css';
import '../../css/p/ptg9utb3o.css';
import '../../css/h/hp-gu8klm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="fn1uedc3w wm-k"/><path class="ptg9utb3o wm-k"/><path class="hp-gu8klm wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:signal-high-sketch"} {...others} />);
}

export default Component;
