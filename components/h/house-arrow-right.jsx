import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cbigh_bdo.css';
import '../../css/w/wb9qn2buv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cbigh_bdo"/><path class="wb9qn2buv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:house-arrow-right"} {...others} />);
}

export default Component;
