import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i0hspm_nc.css';
import '../../css/p/ptxggobka.css';
import '../../css/s/ssmjkv1jh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="i0hspm_nc"/><path class="ptxggobka"/><path class="ssmjkv1jh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:armchair"} {...others} />);
}

export default Component;
