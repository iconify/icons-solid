import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/auqc0l2pb.css';
import '../../css/u/uzu-udbmv.css';
import '../../css/v/vj3k5ibor.css';
import '../../css/o/oamaorxqt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="auqc0l2pb"/><path class="uzu-udbmv"/><path class="vj3k5ibor"/><path class="oamaorxqt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:whiteboard"} {...others} />);
}

export default Component;
