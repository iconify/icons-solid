import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z_chs4b_e.css';
import '../../css/a/atr8hqb_v.css';
import '../../css/z/zv8c8mbtn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="z_chs4b_e"/><path class="atr8hqb_v"/><path class="zv8c8mbtn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:map-pin-x"} {...others} />);
}

export default Component;
