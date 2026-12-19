import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/u-25w7wug.css';
import '../../css/k/k4-0v7zmv.css';
import '../../css/d/doa6fubmi.css';
import '../../css/a/a6qwz-bfz.css';
import '../../css/x/xbntfzb5w.css';
import '../../css/j/jx_v91qma.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="u-25w7wug"/><path class="k4-0v7zmv"/></g><path class="doa6fubmi"/><path class="a6qwz-bfz"/><path class="xbntfzb5w"/><path class="jx_v91qma"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quote-up-duotone"} {...others} />);
}

export default Component;
