import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wj09z_qsu.css';
import '../../css/t/tzq1sgjfp.css';
import '../../css/b/bwouwbcxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wj09z_qsu"/><path class="tzq1sgjfp"/><path class="bwouwbcxp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mail-unread"} {...others} />);
}

export default Component;
