import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qgo7ns1vr.css';
import '../../css/p/pceskpb1f.css';
import '../../css/c/cpw2_5blw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qgo7ns1vr"/><path class="pceskpb1f"/><path class="cpw2_5blw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:feather"} {...others} />);
}

export default Component;
