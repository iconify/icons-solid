import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kk05o5b_l.css';
import '../../css/x/xv6kuw8hw.css';
import '../../css/z/zs4lftbea.css';
import '../../css/a/ag1_-_bgt.css';
import '../../css/j/jshsgs3au.css';
import '../../css/v/vkib8fbdo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kk05o5b_l"/><path class="xv6kuw8hw"/><path class="zs4lftbea"/><path class="ag1_-_bgt"/><path class="jshsgs3au"/><path class="vkib8fbdo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow"} {...others} />);
}

export default Component;
