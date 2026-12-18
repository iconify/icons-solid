import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p8eju5f9m.css';
import '../../css/v/vwa4nu4dh.css';
import '../../css/u/ukm3j_bdf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="p8eju5f9m"/><path class="vwa4nu4dh"/><path class="ukm3j_bdf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scanner"} {...others} />);
}

export default Component;
