import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/c5l-ykf2w.css';
import '../../css/c/c8d0y1o7w.css';
import '../../css/t/tssptplkx.css';
import '../../css/v/v9nua624n.css';
import '../../css/w/wj8bogbyw.css';
import '../../css/l/lnukl6bxb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="c5l-ykf2w wm-shadow"/><path class="c8d0y1o7w wm-shadow"/><path class="tssptplkx"/><path class="v9nua624n"/><path class="wj8bogbyw"/><path class="lnukl6bxb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:calendar-heart"} {...others} />);
}

export default Component;
