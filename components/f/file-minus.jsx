import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ucmzxbv1y.css';
import '../../css/v/vj3k5ibor.css';
import '../../css/d/dygl0op_e.css';
import '../../css/d/d79wdv-nn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ucmzxbv1y"/><path class="vj3k5ibor"/><path class="dygl0op_e"/><path class="d79wdv-nn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-minus"} {...others} />);
}

export default Component;
