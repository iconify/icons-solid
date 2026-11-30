import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nudom_b7y.css';
import '../../css/q/qek14ac-i.css';
import '../../css/p/pu1680q2w.css';
import '../../css/e/et3kr7bpb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="nudom_b7y"/><path class="qek14ac-i"/><path class="pu1680q2w"/><path class="et3kr7bpb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:drill"} {...others} />);
}

export default Component;
