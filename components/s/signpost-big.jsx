import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h3n8a8vom.css';
import '../../css/z/z4kgfo5_t.css';
import '../../css/k/khcmxib2w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="h3n8a8vom"/><path class="z4kgfo5_t"/><path class="khcmxib2w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:signpost-big"} {...others} />);
}

export default Component;
