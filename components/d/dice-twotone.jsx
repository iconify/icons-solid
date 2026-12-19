import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/ddi5g7cwv.css';
import '../../css/g/g893x-ypb.css';
import '../../css/n/ns598pijq.css';
import '../../css/q/q31gi4bbj.css';
import '../../css/o/oc455qnfz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ddi5g7cwv"/><g class="g893x-ypb"><path class="ns598pijq"/><path class="q31gi4bbj"/><path class="oc455qnfz"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dice-twotone"} {...others} />);
}

export default Component;
