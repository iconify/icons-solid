import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ng0pzovye.css';
import '../../css/t/tl0h0-b7j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ng0pzovye"/><path class="tl0h0-b7j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:row-horizontal-broken"} {...others} />);
}

export default Component;
