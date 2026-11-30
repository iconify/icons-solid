import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/ay4q57yql.css';
import '../../css/x/xjf79hbte.css';
import '../../css/n/n7q3sfbdi.css';
import '../../css/g/g2y3hi8im.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGyrmCHciK" clipPathUnits="userSpaceOnUse"><path class="ay4q57yql"/></clipPath></defs><path class="xjf79hbte"/><g clip-path="url(#SVGyrmCHciK)"><path class="n7q3sfbdi"/></g><path class="g2y3hi8im"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:traffic-cone"} {...others} />);
}

export default Component;
