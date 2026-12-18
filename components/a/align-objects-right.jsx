import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mrvt89b-j.css';
import '../../css/s/sib7o3bip.css';
import '../../css/s/s0sbzrbpb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mrvt89b-j"/><path class="sib7o3bip"/><path class="s0sbzrbpb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:align-objects-right"} {...others} />);
}

export default Component;
