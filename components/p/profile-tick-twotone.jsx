import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/igyb4ubbz.css';
import '../../css/r/rdoo6ab_k.css';
import '../../css/n/nowwtabic.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="igyb4ubbz"/><path class="rdoo6ab_k"/><path class="nowwtabic"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile-tick-twotone"} {...others} />);
}

export default Component;
