import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywa1l_bxk.css';
import '../../css/f/f0hpg74gs.css';
import '../../css/g/gvvkb8irv.css';
import '../../css/a/acuqt8_ke.css';
import '../../css/w/wxxm4mbvs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ywa1l_bxk"/><path class="f0hpg74gs"/><path class="gvvkb8irv"/><path class="acuqt8_ke"/><path class="wxxm4mbvs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-disable-broken"} {...others} />);
}

export default Component;
