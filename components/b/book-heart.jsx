import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/t/tk59wev6l.css';
import '../../css/s/sydq02bwc.css';
import '../../css/s/s9ghn6biw.css';
import '../../css/o/oykk8g3sc.css';
import '../../css/x/xiigtxk4w.css';
import '../../css/b/b4naf0b_a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="tk59wev6l wm-shadow"/><path class="sydq02bwc"/><path class="s9ghn6biw"/><path class="oykk8g3sc"/><path class="wm-shine xiigtxk4w"/><path class="b4naf0b_a wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:book-heart"} {...others} />);
}

export default Component;
