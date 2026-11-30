import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sn0131gve.css';
import '../../css/q/q7aq26bsy.css';
import '../../css/n/nx7-cfu7w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="sn0131gve"/><path class="q7aq26bsy"/><path class="nx7-cfu7w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mop"} {...others} />);
}

export default Component;
