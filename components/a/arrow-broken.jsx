import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kk05o5b_l.css';
import '../../css/x/xv6kuw8hw.css';
import '../../css/z/zs4lftbea.css';
import '../../css/o/os5kgd88p.css';
import '../../css/c/c-bc7ib_p.css';
import '../../css/j/jshsgs3au.css';
import '../../css/v/vkib8fbdo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kk05o5b_l"/><path class="xv6kuw8hw"/><path class="zs4lftbea"/><path class="os5kgd88p"/><path class="c-bc7ib_p"/><path class="jshsgs3au"/><path class="vkib8fbdo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-broken"} {...others} />);
}

export default Component;
