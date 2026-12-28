import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/irr61h__m.css';
import '../../css/d/d0arzbbir.css';
import '../../css/g/gei6d5boq.css';
import '../../css/x/xc3o3npbr.css';
import '../../css/h/hgjoqxj1e.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="irr61h__m"/><path class="d0arzbbir"/><path class="gei6d5boq"/><path class="xc3o3npbr"/><path class="hgjoqxj1e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:apachejmeter-wordmark"} {...others} />);
}

export default Component;
