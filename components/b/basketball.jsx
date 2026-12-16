import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/asqlutt7r.css';
import '../../css/o/o64btok0a.css';
import '../../css/a/ad9gjac4j.css';
import '../../css/q/qdx8teblq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="asqlutt7r"/><path class="o64btok0a wm-shine"/><path class="ad9gjac4j wm-k"/><path class="qdx8teblq wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:basketball"} {...others} />);
}

export default Component;
