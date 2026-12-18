import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/ps8fr126s.css';
import '../../css/k/k35fodd0h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ps8fr126s"/><path class="k35fodd0h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:row-horizontal"} {...others} />);
}

export default Component;
