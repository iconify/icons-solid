import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/f/fp2snc7nk.css';
import '../../css/c/c-xpxx_kp.css';
import '../../css/o/oq4hw-bwn.css';
import '../../css/a/a7qsl-b2q.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="fp2snc7nk"/><path class="c-xpxx_kp"/><path class="oq4hw-bwn"/><path class="a7qsl-b2q"/></g><path class="qkllh3m2d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-square-twotone"} {...others} />);
}

export default Component;
