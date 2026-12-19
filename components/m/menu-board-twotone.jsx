import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/u/uwzyqjbqb.css';
import '../../css/m/mrj0-yb3h.css';
import '../../css/j/j2_wby0te.css';
import '../../css/l/lanl0ebiz.css';
import '../../css/s/szditwjfp.css';
import '../../css/b/blepmuxvi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="uwzyqjbqb"/><path class="mrj0-yb3h"/><path class="j2_wby0te"/><path class="lanl0ebiz"/><path class="szditwjfp"/><path class="blepmuxvi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:menu-board-twotone"} {...others} />);
}

export default Component;
