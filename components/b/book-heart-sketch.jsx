import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/ckwgx03lv.css';
import '../../css/d/dn2om_bmr.css';
import '../../css/v/vcccjbbkf.css';
import '../../css/g/g1nd8zbcw.css';
import '../../css/g/g7a7subew.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ckwgx03lv"/><path class="dn2om_bmr wm-k"/><path class="vcccjbbkf wm-a"/><path class="g1nd8zbcw wm-k"/><path class="g7a7subew wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:book-heart-sketch"} {...others} />);
}

export default Component;
