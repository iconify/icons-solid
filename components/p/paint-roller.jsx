import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n3-mpvbtq.css';
import '../../css/x/xnup1obpg.css';
import '../../css/w/w6d02zgbe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n3-mpvbtq"/><path class="xnup1obpg"/><path class="w6d02zgbe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:paint-roller"} {...others} />);
}

export default Component;
