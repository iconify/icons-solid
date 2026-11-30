import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/ghguxv0gf.css';
import '../../css/d/d6mxocbsn.css';
import '../../css/s/shv7t_k_r.css';
import '../../css/e/e4-3avb0g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ghguxv0gf"/><path class="d6mxocbsn"/><path class="shv7t_k_r"/><path class="e4-3avb0g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:blood-pressure"} {...others} />);
}

export default Component;
