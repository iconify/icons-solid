import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/puolaabmm.css';
import '../../css/q/qvhj_i2uk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="puolaabmm"/><path class="qvhj_i2uk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:arrow-left-from-line"} {...others} />);
}

export default Component;
