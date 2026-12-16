import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/ty--f3bfb.css';
import '../../css/i/igfr5rbcs.css';
import '../../css/f/f0jmpkb4z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="ty--f3bfb wm-shadow"/><path class="igfr5rbcs wm-shadow"/><path class="f0jmpkb4z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:webhook"} {...others} />);
}

export default Component;
