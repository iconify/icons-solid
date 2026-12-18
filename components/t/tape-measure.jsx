import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/ws8mtb88u.css';
import '../../css/d/dq7wickru.css';
import '../../css/r/rhqh2tdnv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ws8mtb88u"/><path class="dq7wickru"/><path class="rhqh2tdnv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:tape-measure"} {...others} />);
}

export default Component;
