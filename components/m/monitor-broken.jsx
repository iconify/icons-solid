import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o3oi7abqi.css';
import '../../css/c/cwv67n-ve.css';
import '../../css/q/qqk_ynb0i.css';
import '../../css/l/lgu-s5bfi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o3oi7abqi"/><path class="cwv67n-ve"/><path class="qqk_ynb0i"/><path class="lgu-s5bfi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:monitor-broken"} {...others} />);
}

export default Component;
