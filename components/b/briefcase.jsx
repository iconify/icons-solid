import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bqvi_bc0b.css';
import '../../css/r/r4h1hdaxx.css';
import '../../css/w/wnsxm1qdr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bqvi_bc0b"/><path class="r4h1hdaxx"/><path class="wnsxm1qdr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:briefcase"} {...others} />);
}

export default Component;
