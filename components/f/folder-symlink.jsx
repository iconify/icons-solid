import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pj2yshbjv.css';
import '../../css/y/y8u8dohiv.css';
import '../../css/i/i-vnfcb8n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pj2yshbjv"/><path class="y8u8dohiv"/><path class="i-vnfcb8n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-symlink"} {...others} />);
}

export default Component;
