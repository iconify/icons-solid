import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/g9ndzmmnp.css';
import '../../css/u/u499ubbud.css';
import '../../css/l/lcpw-ebox.css';
import '../../css/f/f593lfbvh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="g9ndzmmnp wm-shadow"/><path class="u499ubbud wm-shadow"/><path class="lcpw-ebox"/><path class="f593lfbvh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:rugby"} {...others} />);
}

export default Component;
