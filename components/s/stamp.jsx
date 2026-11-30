import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kztw_db4s.css';
import '../../css/w/wkz0_kbdi.css';
import '../../css/u/utnxqcmrm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kztw_db4s"/><path class="wkz0_kbdi"/><path class="utnxqcmrm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:stamp"} {...others} />);
}

export default Component;
