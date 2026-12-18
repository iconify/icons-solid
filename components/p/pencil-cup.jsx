import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nm3h_yycv.css';
import '../../css/u/ue9q_m2iw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nm3h_yycv"/><path class="ue9q_m2iw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pencil-cup"} {...others} />);
}

export default Component;
