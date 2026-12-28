import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/immepedgn.css';
import '../../css/a/akeb05bxr.css';
import '../../css/s/s0-pt9ivk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="immepedgn"/><path class="akeb05bxr"/><path class="s0-pt9ivk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cube-2"} {...others} />);
}

export default Component;
