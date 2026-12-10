import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y5vgbcb_s.css';
import '../../css/y/yppwybb1q.css';
import '../../css/l/l5o_kbd6o.css';
import '../../css/d/d_pkdmb5q.css';
import '../../css/h/hmkugxtnl.css';
import '../../css/u/ur5lbrbnw.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="y5vgbcb_s"/><path class="yppwybb1q"/><path class="l5o_kbd6o"/><path class="d_pkdmb5q"/><path class="hmkugxtnl"/><path class="ur5lbrbnw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ss-4x3"} {...others} />);
}

export default Component;
