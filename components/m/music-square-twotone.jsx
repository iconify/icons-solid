import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v2cmpqgbf.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/i/iz-irbb6x.css';
import '../../css/p/pf2vhcbyc.css';
import '../../css/d/dltaxmv6g.css';
import '../../css/a/am4tceb4g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v2cmpqgbf"/><g class="n52mgrb1s"><path class="iz-irbb6x"/><path class="pf2vhcbyc"/><path class="dltaxmv6g"/><path class="am4tceb4g"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-square-twotone"} {...others} />);
}

export default Component;
