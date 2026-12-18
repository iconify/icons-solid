import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m090ocbzv.css';
import '../../css/t/t83-j3b_m.css';
import '../../css/p/phbr5ac3j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m090ocbzv"/><path class="t83-j3b_m"/><path class="phbr5ac3j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:align-objects-top"} {...others} />);
}

export default Component;
