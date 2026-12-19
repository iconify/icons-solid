import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/upbek-yiw.css';
import '../../css/s/s0nimabca.css';
import '../../css/k/k6-f20biu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="upbek-yiw"/><path class="s0nimabca"/><path class="k6-f20biu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sidebar-right-broken"} {...others} />);
}

export default Component;
