import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gp_8x1bzb.css';
import '../../css/c/com_qxfmn.css';
import '../../css/c/cajt4xbio.css';
import '../../css/w/wbxziabcm.css';
import '../../css/t/t5fbf9b5h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="gp_8x1bzb"><path class="com_qxfmn"/><path class="cajt4xbio"/><path class="wbxziabcm"/><path class="t5fbf9b5h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-column-decreasing"} {...others} />);
}

export default Component;
