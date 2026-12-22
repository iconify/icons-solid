import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e844wlb0k.css';
import '../../css/k/kms24kexj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="e844wlb0k"/><path class="kms24kexj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:power"} {...others} />);
}

export default Component;
