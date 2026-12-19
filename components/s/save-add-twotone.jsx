import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdfn3ibgu.css';
import '../../css/z/zx33ln8of.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/j/j6mo9kb6d.css';
import '../../css/w/wix--abns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vdfn3ibgu"/><path class="zx33ln8of"/><g class="n52mgrb1s"><path class="j6mo9kb6d"/><path class="wix--abns"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:save-add-twotone"} {...others} />);
}

export default Component;
