import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oqz_ncc6e.css';
import '../../css/x/xnup1obpg.css';
import '../../css/e/e7-s6kbud.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="oqz_ncc6e"/><path class="xnup1obpg"/><path class="e7-s6kbud"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:paint-roller"} {...others} />);
}

export default Component;
