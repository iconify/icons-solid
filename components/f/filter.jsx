import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ik271zb2w.css';
import '../../css/t/t1mx94isc.css';
import '../../css/h/h8v_lrbkh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ik271zb2w"/><path class="t1mx94isc"/><path class="h8v_lrbkh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:filter"} {...others} />);
}

export default Component;
