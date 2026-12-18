import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e_g6ugbsj.css';
import '../../css/t/t-psczbqj.css';
import '../../css/r/r5in_tbws.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e_g6ugbsj"/><path class="t-psczbqj"/><path class="r5in_tbws"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:rainbow"} {...others} />);
}

export default Component;
