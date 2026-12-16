import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/wfnxxkrug.css';
import '../../css/b/b1t3790wa.css';
import '../../css/h/hi0u8_b9o.css';
import '../../css/f/ftdx0nb0d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wfnxxkrug wm-shadow"/><path class="b1t3790wa wm-shadow"/><path class="hi0u8_b9o"/><path class="ftdx0nb0d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:plane-landing"} {...others} />);
}

export default Component;
