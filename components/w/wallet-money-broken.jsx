import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h5_8buuca.css';
import '../../css/k/k4bvdn06c.css';
import '../../css/m/mqr5vjb2p.css';
import '../../css/d/dc5vknbtb.css';
import '../../css/y/yqlmo-jio.css';
import '../../css/c/ceup_8bbs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h5_8buuca"/><path class="k4bvdn06c"/><path class="mqr5vjb2p"/><path class="dc5vknbtb"/><path class="yqlmo-jio"/><path class="ceup_8bbs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-money-broken"} {...others} />);
}

export default Component;
