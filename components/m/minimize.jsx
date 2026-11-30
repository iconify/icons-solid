import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/crobx6zmi.css';
import '../../css/e/eenmv2btb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="crobx6zmi"/><path class="eenmv2btb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:minimize"} {...others} />);
}

export default Component;
