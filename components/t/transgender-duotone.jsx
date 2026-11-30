import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/z/z475fobui.css';
import '../../css/o/ohjapob9k.css';
import '../../css/a/afy5_0b9s.css';
import '../../css/q/qu5trolhk.css';
import '../../css/p/pufnywdtz.css';
import '../../css/t/tnsirwbzc.css';
import '../../css/r/r7bw2tgui.css';
import '../../css/c/c-is5pb0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="z475fobui"/><path class="ohjapob9k"/><path class="afy5_0b9s"/><path class="qu5trolhk"/><path class="pufnywdtz"/><path class="tnsirwbzc"/><path class="r7bw2tgui"/><path class="c-is5pb0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:transgender-duotone"} {...others} />);
}

export default Component;
