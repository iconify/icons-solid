import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j74xz2bhl.css';
import '../../css/v/v95kumk1w.css';
import '../../css/i/ifhg5qbpq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="j74xz2bhl"/><path class="v95kumk1w"/><path class="ifhg5qbpq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:eraser-bold"} {...others} />);
}

export default Component;
