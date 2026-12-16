import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/u/ut275gbvs.css';
import '../../css/l/ltf3_gawb.css';
import '../../css/x/x26jbtbaw.css';
import '../../css/q/qla798c5h.css';
import '../../css/n/nxxpsub0e.css';
import '../../css/j/jgtis7b9v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ut275gbvs"/><path class="ltf3_gawb wm-shine"/><path class="wm-k x26jbtbaw"/><path class="qla798c5h wm-a"/><path class="nxxpsub0e wm-s"/><path class="jgtis7b9v wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:video-off"} {...others} />);
}

export default Component;
