import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/h/hbepn3mdc.css';
import '../../css/m/mj7spjpcq.css';
import '../../css/p/pyuoz4b4d.css';
import '../../css/s/sxf0jm3ng.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="hbepn3mdc wm-shadow"/><path class="mj7spjpcq wm-shadow"/><path class="pyuoz4b4d"/><path class="sxf0jm3ng"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:football"} {...others} />);
}

export default Component;
