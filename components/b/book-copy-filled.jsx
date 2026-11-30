import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xjc281b6p.css';
import '../../css/f/fx610dbwq.css';
import '../../css/a/aunlrqaiq.css';
import '../../css/k/kkp-are8u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xjc281b6p"/><path class="fx610dbwq"/><path class="aunlrqaiq"/><path class="kkp-are8u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:book-copy-filled"} {...others} />);
}

export default Component;
