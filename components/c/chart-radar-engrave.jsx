import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/l23t2tldt.css';
import '../../css/p/p4wup_eqo.css';
import '../../css/t/tef40lqus.css';
import '../../css/g/gd0i9cdxp.css';
import '../../css/l/lv78lib8e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="l23t2tldt wm-k"/><path class="p4wup_eqo wm-a"/><path class="tef40lqus wm-shadow"/><path class="gd0i9cdxp wm-k"/><path class="lv78lib8e wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:chart-radar-engrave"} {...others} />);
}

export default Component;
