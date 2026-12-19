import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u9-szg8xe.css';
import '../../css/s/s-41x2d_g.css';
import '../../css/m/m_v41abnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="u9-szg8xe"/><path class="s-41x2d_g"/><path class="m_v41abnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:security-card-bulk"} {...others} />);
}

export default Component;
