import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pu49ctp1q.css';
import '../../css/a/ad49o9fav.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pu49ctp1q"/><path class="ad49o9fav"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:graph-path"} {...others} />);
}

export default Component;
