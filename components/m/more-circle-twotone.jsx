import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wvo7txbkg.css';
import '../../css/k/kzfgoxbwe.css';
import '../../css/f/fc05a-b1a.css';
import '../../css/x/xmxgg-c-p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wvo7txbkg"/><path class="kzfgoxbwe"/><path class="fc05a-b1a"/><path class="xmxgg-c-p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:more-circle-twotone"} {...others} />);
}

export default Component;
