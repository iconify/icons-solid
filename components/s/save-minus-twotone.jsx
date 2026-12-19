import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdfn3ibgu.css';
import '../../css/z/zx33ln8of.css';
import '../../css/s/s1rj_kbwk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vdfn3ibgu"/><path class="zx33ln8of"/><path class="s1rj_kbwk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:save-minus-twotone"} {...others} />);
}

export default Component;
