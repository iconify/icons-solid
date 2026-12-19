import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wogvdqbnu.css';
import '../../css/i/ipdsinmlv.css';
import '../../css/l/l4b4glbap.css';
import '../../css/n/nh-ht0a3d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path pathLength="100" class="wogvdqbnu"/><path class="ipdsinmlv"/><path class="l4b4glbap"/><path class="nh-ht0a3d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:plug-broken"} {...others} />);
}

export default Component;
