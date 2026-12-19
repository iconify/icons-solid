import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qe52kqb2d.css';
import '../../css/d/dc5vknbtb.css';
import '../../css/p/pnjmg5k0g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qe52kqb2d"/><path class="dc5vknbtb"/><path class="pnjmg5k0g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-2-broken"} {...others} />);
}

export default Component;
