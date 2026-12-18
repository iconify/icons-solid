import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mam4a4gni.css';
import '../../css/p/pcdp9kbif.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="mam4a4gni"/><path class="pcdp9kbif"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:flag"} {...others} />);
}

export default Component;
