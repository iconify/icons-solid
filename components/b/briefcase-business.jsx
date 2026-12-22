import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qyf-1_e4g.css';
import '../../css/b/b1ao8bcry.css';
import '../../css/i/inf8g4buf.css';
import '../../css/q/qwd347bnq.css';
import '../../css/p/ph73zvbxs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="qyf-1_e4g"/><path class="b1ao8bcry"/><path class="inf8g4buf"/><path class="qwd347bnq"/><path class="ph73zvbxs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:briefcase-business"} {...others} />);
}

export default Component;
