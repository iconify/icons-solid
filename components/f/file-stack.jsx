import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cif43ujxv.css';
import '../../css/e/e3667lb-k.css';
import '../../css/y/ya4uwebtg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cif43ujxv"/><path class="e3667lb-k"/><path class="ya4uwebtg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-stack"} {...others} />);
}

export default Component;
