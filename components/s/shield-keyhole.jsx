import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/azbjede1t.css';
import '../../css/i/i6z4bnbgg.css';
import '../../css/u/uhvf3641p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="azbjede1t"/><path class="i6z4bnbgg"/><path class="uhvf3641p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:shield-keyhole"} {...others} />);
}

export default Component;
