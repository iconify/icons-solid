import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r40hkhxxs.css';
import '../../css/n/nse2gjbxc.css';
import '../../css/n/nlfqqub6j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r40hkhxxs"/><path class="nse2gjbxc"/><path class="nlfqqub6j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-broken"} {...others} />);
}

export default Component;
