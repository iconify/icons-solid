import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tlt_otbzs.css';
import '../../css/l/ld-q27bjs.css';
import '../../css/n/nol19vq4t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tlt_otbzs"/><path class="ld-q27bjs"/><circle class="nol19vq4t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:image-exclamation-point"} {...others} />);
}

export default Component;
