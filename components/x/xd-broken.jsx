import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hpx484bhp.css';
import '../../css/l/lunjjxbqk.css';
import '../../css/k/kbv-m3nxh.css';
import '../../css/m/m5izxujgs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hpx484bhp"/><path class="lunjjxbqk"/><path class="kbv-m3nxh"/><path class="m5izxujgs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:xd-broken"} {...others} />);
}

export default Component;
