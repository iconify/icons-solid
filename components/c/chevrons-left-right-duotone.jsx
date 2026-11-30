import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uo6auxt7p.css';
import '../../css/h/heq4a24pv.css';
import '../../css/v/vf2ew6hnf.css';
import '../../css/o/os_024-qa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="uo6auxt7p"/><path class="heq4a24pv"/><path class="vf2ew6hnf"/><path class="os_024-qa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chevrons-left-right-duotone"} {...others} />);
}

export default Component;
