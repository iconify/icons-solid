import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/tkih76bgk.css';
import '../../css/l/lgl8geypu.css';
import '../../css/a/aobt44f-f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="tkih76bgk"/><path class="lgl8geypu"/><path class="aobt44f-f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:voicemail"} {...others} />);
}

export default Component;
