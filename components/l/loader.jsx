import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iy1p1vhxy.css';
import '../../css/n/np7gywwgf.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="nrj6p8qat"><path class="iy1p1vhxy"/><path class="np7gywwgf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:loader"} {...others} />);
}

export default Component;
