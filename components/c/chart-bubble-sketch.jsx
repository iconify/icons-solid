import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/ehy9g_b8z.css';
import '../../css/d/dkutmyhuj.css';
import '../../css/a/ab7q8dxpv.css';
import '../../css/r/rk0qx2c4q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ehy9g_b8z"/><path class="dkutmyhuj wm-a"/><path class="ab7q8dxpv wm-k"/><path class="rk0qx2c4q wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:chart-bubble-sketch"} {...others} />);
}

export default Component;
