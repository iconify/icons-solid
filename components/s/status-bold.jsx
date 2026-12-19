import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n_2fwib2s.css';
import '../../css/u/u-omk4b_j.css';
import '../../css/i/ilm_jcpla.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="n_2fwib2s"/><path class="u-omk4b_j"/><path class="ilm_jcpla"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:status-bold"} {...others} />);
}

export default Component;
