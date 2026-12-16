import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zdv2jph6r.css';
import '../../css/u/u1mon9cdo.css';
import '../../css/l/lg-8n1num.css';
import '../../css/f/fbzzedcdm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zdv2jph6r"/><path class="u1mon9cdo wm-a"/><path class="lg-8n1num"/><path class="fbzzedcdm wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:chart-treemap-duo"} {...others} />);
}

export default Component;
