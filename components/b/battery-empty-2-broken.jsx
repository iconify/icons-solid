import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h9gpc3too.css';
import '../../css/y/ywa1l_bxk.css';
import '../../css/w/wd-euub-d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h9gpc3too"/><path class="ywa1l_bxk"/><path class="wd-euub-d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-empty-2-broken"} {...others} />);
}

export default Component;
