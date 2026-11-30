import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y1nv0_bpm.css';
import '../../css/k/ka58oebha.css';
import '../../css/q/qsl0mvbxo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y1nv0_bpm"/><path class="ka58oebha"/><path class="qsl0mvbxo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:trophy"} {...others} />);
}

export default Component;
