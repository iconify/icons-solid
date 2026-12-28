import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y7lrxobsk.css';
import '../../css/i/i7jmu8bhb.css';
import '../../css/v/vx984ygoq.css';
import '../../css/q/qryq3ub4w.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="y7lrxobsk"/><path class="i7jmu8bhb"/><path class="vx984ygoq"/><path class="qryq3ub4w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:history"} {...others} />);
}

export default Component;
