import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/y181wmbkk.css';
import '../../css/t/txw5gj7rq.css';
import '../../css/w/wahk2sbpp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow y181wmbkk"/><path class="txw5gj7rq wm-shadow"/><path class="wahk2sbpp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:snowflake"} {...others} />);
}

export default Component;
