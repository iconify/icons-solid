import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uh51x46il.css';
import '../../css/i/iym7bbcwp.css';
import '../../css/v/vrdws6b7z.css';
import '../../css/d/dewqhzbdu.css';
import '../../css/d/d4i1v0bow.css';
import '../../css/m/m0cfj463e.css';
import '../../css/h/h-qohjtqk.css';
import '../../css/b/bj09lbbhj.css';
import '../../css/a/ai5nmwbfw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="uh51x46il wm-shadow"/><path class="iym7bbcwp wm-k"/><path class="vrdws6b7z wm-k"/><path class="dewqhzbdu wm-k"/><path class="d4i1v0bow wm-k"/><path class="m0cfj463e wm-k"/><path class="h-qohjtqk wm-shine"/><path class="bj09lbbhj wm-a"/><path class="ai5nmwbfw wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:send-to-back"} {...others} />);
}

export default Component;
