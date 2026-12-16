import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/yckwxgbfk.css';
import '../../css/c/cdh3bhbks.css';
import '../../css/c/cdct05brh.css';
import '../../css/o/oel--teir.css';
import '../../css/w/wsm9oynpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow yckwxgbfk"/><path class="cdh3bhbks wm-shadow"/><path class="cdct05brh"/><path class="oel--teir"/><path class="wsm9oynpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:drill"} {...others} />);
}

export default Component;
