import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bh1k32bev.css';
import '../../css/g/gve0u2b4e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bh1k32bev"/><path class="gve0u2b4e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:safe-home-broken"} {...others} />);
}

export default Component;
