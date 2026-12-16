import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b_j5dlbzq.css';
import '../../css/l/l584inb4d.css';
import '../../css/e/etgjv37kw.css';
import '../../css/i/ir5w53bme.css';
import '../../css/n/ntezpkbkx.css';
import '../../css/h/huz33prhl.css';
import '../../css/o/o5wpzbcpm.css';
import '../../css/q/qnhjtc5qt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="b_j5dlbzq wm-shadow"/><path class="l584inb4d"/><path class="etgjv37kw"/><path class="ir5w53bme"/><path class="ntezpkbkx"/><path class="huz33prhl wm-a"/><path class="o5wpzbcpm"/><path class="qnhjtc5qt wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:kayak"} {...others} />);
}

export default Component;
