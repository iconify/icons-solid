import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/h/htgyhrc2c.css';
import '../../css/e/ed36hkrzr.css';
import '../../css/m/mo27jbbav.css';
import '../../css/z/zepm3hw6x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="htgyhrc2c wm-shadow"/><path class="ed36hkrzr wm-shadow"/><path class="mo27jbbav"/><path class="zepm3hw6x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:redo-2"} {...others} />);
}

export default Component;
