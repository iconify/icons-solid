import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n2l28pbns.css';
import '../../css/x/xifnfje-y.css';
import '../../css/u/ur6b199wo.css';
import '../../css/h/hk4iop1-m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n2l28pbns"/><path class="xifnfje-y"/><path class="ur6b199wo"/><path class="hk4iop1-m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-play-broken"} {...others} />);
}

export default Component;
