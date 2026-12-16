import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/bx94mrbnp.css';
import '../../css/k/kuiglsbgb.css';
import '../../css/b/berlmv5rk.css';
import '../../css/v/ve3i-c-od.css';
import '../../css/a/a7qdnq2ai.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="bx94mrbnp"/><path class="kuiglsbgb wm-k"/><path class="berlmv5rk wm-k"/><path class="ve3i-c-od wm-a"/><path class="a7qdnq2ai wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:dental-chair-sketch"} {...others} />);
}

export default Component;
