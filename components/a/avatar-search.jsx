import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/f/fa_qduckq.css';
import '../../css/t/tvec0zbmn.css';
import '../../css/j/juzmctrzf.css';
import '../../css/b/by0vinbrn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="fa_qduckq"/><path class="tvec0zbmn"/><path class="juzmctrzf"/><path class="by0vinbrn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:avatar-search"} {...others} />);
}

export default Component;
