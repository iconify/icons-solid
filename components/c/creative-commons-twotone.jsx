import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kgboqa7fa.css';
import '../../css/l/l9cmlybfp.css';
import '../../css/s/spzkyijxm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kgboqa7fa"/><path class="l9cmlybfp"/><path class="spzkyijxm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:creative-commons-twotone"} {...others} />);
}

export default Component;
