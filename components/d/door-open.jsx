import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/o/ofdp1tb1c.css';
import '../../css/f/f5r_8e49l.css';
import '../../css/a/a8jnoac-h.css';
import '../../css/o/ow33-4b8p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="ofdp1tb1c wm-shadow"/><path class="f5r_8e49l wm-shadow"/><path class="a8jnoac-h"/><path class="ow33-4b8p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:door-open"} {...others} />);
}

export default Component;
