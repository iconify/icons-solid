import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ocjv5obzn.css';
import '../../css/m/m3j4gibto.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ocjv5obzn"/><path class="m3j4gibto"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:case-lower"} {...others} />);
}

export default Component;
