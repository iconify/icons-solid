import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/s/sj0tzfw_u.css';
import '../../css/n/n89lkebsk.css';
import '../../css/t/tg-nzydeg.css';
import '../../css/a/axv8pmbir.css';
import '../../css/c/cj89qacjq.css';
import '../../css/i/i4l80cbxv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGaALuxeAJ" x1="9" x2="15" y1="4.5" y2="19.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGaALuxeAJ)" class="sj0tzfw_u"/><path class="n89lkebsk wm-a"/><path class="tg-nzydeg wm-s"/><path class="axv8pmbir wm-shine"/><path class="cj89qacjq wm-shine"/><path class="i4l80cbxv wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:toggle-right"} {...others} />);
}

export default Component;
