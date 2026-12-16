import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/d2lqw11bx.css';
import '../../css/f/fdhb8fb-x.css';
import '../../css/w/wekegdcvt.css';
import '../../css/l/lme8h_alp.css';
import '../../css/m/mp1vr5b5e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="d2lqw11bx"/><path class="fdhb8fb-x wm-s"/><path class="wekegdcvt wm-k"/><path class="lme8h_alp wm-a"/><path class="mp1vr5b5e wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:sparkler"} {...others} />);
}

export default Component;
