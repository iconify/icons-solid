import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/g7zmkibck.css';
import '../../css/w/we_doqiad.css';
import '../../css/r/rcqzrw5ft.css';
import '../../css/q/q06sked2a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="g7zmkibck wm-shadow"/><path class="we_doqiad wm-shadow"/><path class="rcqzrw5ft"/><path class="q06sked2a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:pretzel"} {...others} />);
}

export default Component;
