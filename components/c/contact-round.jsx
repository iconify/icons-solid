import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/x/x_46cbwxc.css';
import '../../css/f/fbqinzbqm.css';
import '../../css/m/md9kzqble.css';
import '../../css/e/enwcz9bhf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGdrt1cesO" x1="9" x2="15" y1="1.51" y2="22.42" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGdrt1cesO)" class="x_46cbwxc"/><path class="fbqinzbqm wm-shine"/><path class="md9kzqble wm-shine"/><path class="enwcz9bhf wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:contact-round"} {...others} />);
}

export default Component;
