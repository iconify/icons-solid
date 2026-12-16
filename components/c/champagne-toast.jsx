import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/f/fqecglb-h.css';
import '../../css/q/qtq6qrg6k.css';
import '../../css/g/g43dt-bfl.css';
import '../../css/x/x8ra6ablm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="fqecglb-h wm-shadow"/><path class="qtq6qrg6k wm-shadow"/><path class="g43dt-bfl"/><path class="wm-s x8ra6ablm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:champagne-toast"} {...others} />);
}

export default Component;
