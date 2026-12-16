import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/msi0rxx4m.css';
import '../../css/y/y-jqlnmok.css';
import '../../css/c/cg1ea_bld.css';
import '../../css/w/wp382qb0x.css';
import '../../css/w/w76ts_e1k.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="msi0rxx4m"/><linearGradient id="SVGP5Z9QcAY" x1="124.5" x2="373.8" y1="-31.2" y2="214.6" gradientUnits="userSpaceOnUse"><stop offset="0" class="y-jqlnmok"/><stop offset="1" class="cg1ea_bld"/></linearGradient><path fill="url(#SVGP5Z9QcAY)" class="wp382qb0x"/><path class="w76ts_e1k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:silentsuite"} {...others} />);
}

export default Component;
