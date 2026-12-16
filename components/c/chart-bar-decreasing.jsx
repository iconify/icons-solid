import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/r/rxpbo5nku.css';
import '../../css/b/b0nxr4bsn.css';
import '../../css/n/nf5yp-bgy.css';
import '../../css/v/v_qpa3bus.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="rxpbo5nku"/><path class="b0nxr4bsn wm-k"/><path class="nf5yp-bgy wm-a"/><path class="v_qpa3bus wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:chart-bar-decreasing"} {...others} />);
}

export default Component;
