import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s541yzbyt.css';
import '../../css/c/cvtuzaczf.css';
import '../../css/c/cetl_bc9d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s541yzbyt"/><path class="cvtuzaczf"/><path class="cetl_bc9d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:desktop"} {...others} />);
}

export default Component;
