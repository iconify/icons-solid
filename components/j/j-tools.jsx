import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/if89zibld.css';
import '../../css/f/fr2b3h-lt.css';
import '../../css/w/wglajwewn.css';

const viewBox = {"width":1500,"height":1500};
const content = `<defs><linearGradient id="SVGMghfhdnE" x1="0" x2="1500" y1="0" y2="1500" gradientUnits="userSpaceOnUse"><stop offset="0" class="if89zibld"/><stop offset="1" class="fr2b3h-lt"/></linearGradient></defs><path fill="url(#SVGMghfhdnE)" class="wglajwewn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:j-tools"} {...others} />);
}

export default Component;
