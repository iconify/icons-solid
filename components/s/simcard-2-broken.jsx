import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dkhdqlzby.css';
import '../../css/s/s2fy49jgq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dkhdqlzby"/><path class="s2fy49jgq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:simcard-2-broken"} {...others} />);
}

export default Component;
