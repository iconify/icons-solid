import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pkrd24bzf.css';
import '../../css/i/iy8vxobwn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pkrd24bzf"/><path class="iy8vxobwn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:location-arrow"} {...others} />);
}

export default Component;
