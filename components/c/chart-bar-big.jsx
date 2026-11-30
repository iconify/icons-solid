import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vajax-0mf.css';
import '../../css/k/k8-kke3lt.css';
import '../../css/l/l8jgbobnz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vajax-0mf"/><path class="k8-kke3lt"/><path class="l8jgbobnz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chart-bar-big"} {...others} />);
}

export default Component;
