import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ev0ziij_c.css';
import '../../css/i/iok3oob5z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ev0ziij_c"/><path class="iok3oob5z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:text-initial"} {...others} />);
}

export default Component;
