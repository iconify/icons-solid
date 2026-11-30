import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m2r_1fbmv.css';
import '../../css/s/s42x0-bqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m2r_1fbmv"/><path class="s42x0-bqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:iteration-cw"} {...others} />);
}

export default Component;
