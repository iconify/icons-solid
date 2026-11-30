import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f2h-y9lrm.css';
import '../../css/t/txvyk-tse.css';
import '../../css/r/r14s5ub8l.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="f2h-y9lrm"/><path class="txvyk-tse"/><path class="r14s5ub8l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:shield-alert"} {...others} />);
}

export default Component;
