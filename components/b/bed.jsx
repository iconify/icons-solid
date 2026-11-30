import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k-x7x00ms.css';
import '../../css/n/n3smr3xlh.css';
import '../../css/s/sezzt4zyi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="k-x7x00ms"/><path class="n3smr3xlh"/><path class="sezzt4zyi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bed"} {...others} />);
}

export default Component;
