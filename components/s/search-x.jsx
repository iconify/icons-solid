import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/up36jwb_m.css';
import '../../css/u/u9hxcl_5n.css';
import '../../css/u/uy9b_-b_e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="up36jwb_m"/><path class="u9hxcl_5n"/><path class="uy9b_-b_e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:search-x"} {...others} />);
}

export default Component;
