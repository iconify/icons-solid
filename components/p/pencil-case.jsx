import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pzhn6sbsc.css';
import '../../css/y/yz5c2ybqg.css';
import '../../css/w/wcek_yajd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pzhn6sbsc"/><path class="yz5c2ybqg"/><path class="wcek_yajd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pencil-case"} {...others} />);
}

export default Component;
