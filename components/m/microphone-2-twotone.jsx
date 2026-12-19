import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a18mbdcmr.css';
import '../../css/u/uykpv5b8d.css';
import '../../css/g/gvdhlhoet.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/a/aez92vb3d.css';
import '../../css/o/obcs1cbgf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a18mbdcmr"/><path class="uykpv5b8d"/><path class="gvdhlhoet"/><g class="n52mgrb1s"><path class="aez92vb3d"/><path class="obcs1cbgf"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:microphone-2-twotone"} {...others} />);
}

export default Component;
