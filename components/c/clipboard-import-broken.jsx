import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/psxdvqblc.css';
import '../../css/f/fjbh6lfwq.css';
import '../../css/v/v40plcb0o.css';
import '../../css/y/ydkw3d61g.css';
import '../../css/k/k5t4u-boh.css';
import '../../css/e/eb1vgebrr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="psxdvqblc"/><path class="fjbh6lfwq"/><path class="v40plcb0o"/><path class="ydkw3d61g"/><path class="k5t4u-boh"/><path class="eb1vgebrr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clipboard-import-broken"} {...others} />);
}

export default Component;
