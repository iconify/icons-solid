import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t-5f0svar.css';
import '../../css/u/ueds_zb_c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t-5f0svar"/><path class="ueds_zb_c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pointer"} {...others} />);
}

export default Component;
