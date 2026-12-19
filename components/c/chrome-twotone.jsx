import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciskmib3d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/w/we_qcx-bt.css';
import '../../css/r/ri2porsgb.css';
import '../../css/p/pmwa3jbiz.css';
import '../../css/v/vmxi3sboh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ciskmib3d"/><g class="n52mgrb1s"><path class="we_qcx-bt"/><path class="ri2porsgb"/><path class="pmwa3jbiz"/><path class="vmxi3sboh"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chrome-twotone"} {...others} />);
}

export default Component;
