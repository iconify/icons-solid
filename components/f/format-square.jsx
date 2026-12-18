import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rjn-1roxi.css';
import '../../css/y/y5g6tv4so.css';
import '../../css/h/hffjn1sxz.css';
import '../../css/x/xmibnac4r.css';
import '../../css/f/f7_f02b_k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rjn-1roxi"/><path class="y5g6tv4so"/><path class="hffjn1sxz"/><path class="xmibnac4r"/><path class="f7_f02b_k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:format-square"} {...others} />);
}

export default Component;
