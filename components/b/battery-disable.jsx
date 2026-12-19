import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywa1l_bxk.css';
import '../../css/x/xfyn5abtl.css';
import '../../css/h/h36tkybqn.css';
import '../../css/w/wxxm4mbvs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ywa1l_bxk"/><path class="xfyn5abtl"/><path class="h36tkybqn"/><path class="wxxm4mbvs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-disable"} {...others} />);
}

export default Component;
