import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d159q5bai.css';
import '../../css/d/dgs0-b2wx.css';
import '../../css/d/dhwtfiv-w.css';
import '../../css/d/d-r9l4d2j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d159q5bai"/><path class="dgs0-b2wx"/><path class="dhwtfiv-w"/><path class="d-r9l4d2j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lock-circle-broken"} {...others} />);
}

export default Component;
