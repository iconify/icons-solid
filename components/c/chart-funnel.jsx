import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pl9xlcbrl.css';
import '../../css/z/zq1yx3bdk.css';
import '../../css/w/wf55ovbyo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pl9xlcbrl"/><path class="zq1yx3bdk"/><path class="wf55ovbyo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-funnel"} {...others} />);
}

export default Component;
