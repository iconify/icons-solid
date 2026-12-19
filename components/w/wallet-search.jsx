import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q244lhbwg.css';
import '../../css/n/nfj2ct3mi.css';
import '../../css/n/nlfqqub6j.css';
import '../../css/t/t-xn3wj9u.css';
import '../../css/y/yubxtab2m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q244lhbwg"/><path class="nfj2ct3mi"/><path class="nlfqqub6j"/><path class="t-xn3wj9u"/><path class="yubxtab2m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-search"} {...others} />);
}

export default Component;
