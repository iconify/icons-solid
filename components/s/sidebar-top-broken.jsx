import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uq9w5330v.css';
import '../../css/a/agz48nbeh.css';
import '../../css/u/upbek-yiw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uq9w5330v"/><path class="agz48nbeh"/><path class="upbek-yiw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sidebar-top-broken"} {...others} />);
}

export default Component;
