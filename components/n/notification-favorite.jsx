import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mvx2gt37q.css';
import '../../css/d/dd4jqlbvr.css';
import '../../css/t/tt20ulbro.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mvx2gt37q"/><path class="dd4jqlbvr"/><path class="tt20ulbro"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:notification-favorite"} {...others} />);
}

export default Component;
