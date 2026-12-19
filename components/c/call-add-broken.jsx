import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n5_-52bbg.css';
import '../../css/z/z6ujo9bku.css';
import '../../css/j/j81oo0bvs.css';
import '../../css/z/zel-v1vxz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n5_-52bbg"/><path class="z6ujo9bku"/><path class="j81oo0bvs"/><path class="zel-v1vxz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:call-add-broken"} {...others} />);
}

export default Component;
