import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/h/h-f-vx09h.css';
import '../../css/j/juvozp7-b.css';
import '../../css/x/xg0ak0b0y.css';
import '../../css/g/gn4pyszcz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="h-f-vx09h wm-shadow"/><path class="juvozp7-b wm-shadow"/><path class="xg0ak0b0y"/><path class="gn4pyszcz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:lamp-desk"} {...others} />);
}

export default Component;
