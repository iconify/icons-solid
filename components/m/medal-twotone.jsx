import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tfjgw4kwe.css';
import '../../css/i/i3d673_ku.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tfjgw4kwe"/><path class="i3d673_ku"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:medal-twotone"} {...others} />);
}

export default Component;
