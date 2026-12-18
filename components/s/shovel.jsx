import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lil5i4bhz.css';
import '../../css/k/ksqcx2ffr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lil5i4bhz"/><path class="ksqcx2ffr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shovel"} {...others} />);
}

export default Component;
