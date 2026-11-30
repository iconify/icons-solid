import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ugwfap3po.css';
import '../../css/k/kwxigrrhn.css';
import '../../css/w/wm8-z7bch.css';
import '../../css/t/t80m7ybvg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ugwfap3po"/><path class="kwxigrrhn"/><path class="wm8-z7bch"/><path class="t80m7ybvg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:stretch-vertical-filled"} {...others} />);
}

export default Component;
