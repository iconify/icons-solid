import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jy2u6qbys.css';
import '../../css/p/peybf700p.css';
import '../../css/n/nf4sjebmm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jy2u6qbys"/><path class="peybf700p"/><path class="nf4sjebmm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:arrows-to-axis-horizontal"} {...others} />);
}

export default Component;
