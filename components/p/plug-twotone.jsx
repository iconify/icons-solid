import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pyjlgdccy.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/i/ipdsinmlv.css';
import '../../css/l/l4b4glbap.css';
import '../../css/n/nh-ht0a3d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pyjlgdccy"/><g class="n52mgrb1s"><path class="ipdsinmlv"/><path class="l4b4glbap"/><path class="nh-ht0a3d"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:plug-twotone"} {...others} />);
}

export default Component;
