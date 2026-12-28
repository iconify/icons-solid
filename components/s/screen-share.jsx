import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oi_cdcblp.css';
import '../../css/x/xtfbkkbsq.css';
import '../../css/s/s3khqdb9o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="oi_cdcblp"/><path class="xtfbkkbsq"/><path class="s3khqdb9o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:screen-share"} {...others} />);
}

export default Component;
