import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/teh101yrp.css';
import '../../css/n/nqfeahbcf.css';
import '../../css/u/uy4j0qbsj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="teh101yrp"/><path class="nqfeahbcf"/><path class="uy4j0qbsj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fish-off"} {...others} />);
}

export default Component;
