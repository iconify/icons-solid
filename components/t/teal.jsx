import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ezsptdgqi.css';
import '../../css/p/pkm4lv0ip.css';
import '../../css/k/kftombb0r.css';

const viewBox = {"width":128,"height":128};
const content = `<defs><linearGradient id="SVGX4rEZcNM" x1="113.81" x2="17.6" y1="23.93" y2="111.31" gradientUnits="userSpaceOnUse"><stop offset="0" class="ezsptdgqi"/><stop offset="1" class="pkm4lv0ip"/></linearGradient></defs><path fill="url(#SVGX4rEZcNM)" class="kftombb0r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:teal"} {...others} />);
}

export default Component;
