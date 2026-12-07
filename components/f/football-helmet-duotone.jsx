import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rmkw_ighx.css';
import '../../css/c/cqxhgpblw.css';
import '../../css/g/grga3g8ri.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="rmkw_ighx"/><path class="cqxhgpblw"/><path class="grga3g8ri"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:football-helmet-duotone"} {...others} />);
}

export default Component;
