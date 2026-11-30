import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j1e1y6a6j.css';
import '../../css/p/pittg2fhd.css';
import '../../css/h/hnzy6qbxf.css';
import '../../css/q/qmcau5bza.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="j1e1y6a6j"/><path class="pittg2fhd"/><path class="hnzy6qbxf"/><path class="qmcau5bza"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cake-slice"} {...others} />);
}

export default Component;
