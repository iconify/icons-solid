import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/k/knfpiucmj.css';
import '../../css/g/gh7h4ib4r.css';
import '../../css/o/o1qk--buh.css';
import '../../css/g/g3_eu8prp.css';
import '../../css/b/bobq9-bgf.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGv6iUadpY" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="knfpiucmj"/></mask></defs><g mask="url(#SVGv6iUadpY)"><path class="gh7h4ib4r"/></g><g mask="url(#SVGv6iUadpY)"><path class="o1qk--buh"/></g><path class="g3_eu8prp"/><path class="bobq9-bgf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:fridge"} {...others} />);
}

export default Component;
