import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/t/t3z-ffccr.css';
import '../../css/e/ennd66bbh.css';
import '../../css/q/qkr2ywbdi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="t3z-ffccr"/><path class="ennd66bbh"/><path class="qkr2ywbdi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:notification-bing-twotone"} {...others} />);
}

export default Component;
