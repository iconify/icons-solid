import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oatdzibfu.css';
import '../../css/u/u51ltkb7j.css';
import '../../css/u/u88j7fb3c.css';
import '../../css/i/iqfqm_7io.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="oatdzibfu"/><path class="u51ltkb7j"/><path class="u88j7fb3c"/><path class="iqfqm_7io"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:filter-x-duotone"} {...others} />);
}

export default Component;
