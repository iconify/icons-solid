import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fo73f6bny.css';
import '../../css/q/qmnfak5sl.css';
import '../../css/l/lvk83nb7b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fo73f6bny"/><path class="qmnfak5sl wm-a"/><path class="lvk83nb7b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:bed-single-duo"} {...others} />);
}

export default Component;
