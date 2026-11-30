import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hcmj5-b-c.css';
import '../../css/o/om2t2obtj.css';
import '../../css/n/n2gvm_fxm.css';
import '../../css/k/kp-o-2yvn.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="hcmj5-b-c"/><path class="om2t2obtj"/><path class="n2gvm_fxm"/><path class="kp-o-2yvn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:road"} {...others} />);
}

export default Component;
