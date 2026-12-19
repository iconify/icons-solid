import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z9iqubbdo.css';
import '../../css/h/haemuoxkz.css';
import '../../css/l/lrj14zynt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z9iqubbdo"/><path class="haemuoxkz"/><path class="lrj14zynt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3dcube-broken"} {...others} />);
}

export default Component;
