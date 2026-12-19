import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/f/fykko511d.css';
import '../../css/f/fs38wsb0r.css';
import '../../css/h/heq0q4a3l.css';
import '../../css/e/eu18ccb2h.css';
import '../../css/v/ves632b1k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="fykko511d"/><path class="fs38wsb0r"/><path class="heq0q4a3l"/><path class="eu18ccb2h"/><path class="ves632b1k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-tracking-broken"} {...others} />);
}

export default Component;
