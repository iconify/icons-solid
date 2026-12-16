import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/j/js9266bzu.css';
import '../../css/h/hofcrqz_g.css';
import '../../css/c/c8tsk6bys.css';
import '../../css/w/wxl3a6v4n.css';
import '../../css/x/xx4y8r8xl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="js9266bzu wm-deco"/><path class="hofcrqz_g wm-deco"/><path class="c8tsk6bys wm-k"/><path class="wm-a wxl3a6v4n"/><circle class="wm-a xx4y8r8xl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:mehndi-hand-blueprint"} {...others} />);
}

export default Component;
