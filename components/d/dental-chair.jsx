import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/l/l5j9-ib-z.css';
import '../../css/f/fbd0hob2c.css';
import '../../css/n/npiv--dcf.css';
import '../../css/v/vjc0jibin.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="l5j9-ib-z"/><path class="fbd0hob2c wm-k"/><path class="npiv--dcf wm-a"/><path class="vjc0jibin wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:dental-chair"} {...others} />);
}

export default Component;
