import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bcd5236jl.css';
import '../../css/a/awmrfnb1w.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="bcd5236jl"/><path class="awmrfnb1w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:vn-4x3"} {...others} />);
}

export default Component;
