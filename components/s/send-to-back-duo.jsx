import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lf9itvz3f.css';
import '../../css/j/jraeqt6pe.css';
import '../../css/c/clk5k7cfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lf9itvz3f"/><path class="jraeqt6pe wm-a"/><path class="clk5k7cfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:send-to-back-duo"} {...others} />);
}

export default Component;
