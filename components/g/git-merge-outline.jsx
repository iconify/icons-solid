import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ipzejuxrp.css';
import '../../css/k/k7zt25_qs.css';
import '../../css/v/vgem8xb2j.css';
import '../../css/q/qd5uemblr.css';
import '../../css/l/l6os_-gwt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ipzejuxrp"/><path class="k7zt25_qs"/><path class="vgem8xb2j"/><path class="qd5uemblr"/><path class="l6os_-gwt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:git-merge-outline"} {...others} />);
}

export default Component;
