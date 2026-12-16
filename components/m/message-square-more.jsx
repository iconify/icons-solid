import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/y/yngcailry.css';
import '../../css/u/u7x8adbsu.css';
import '../../css/t/tv-5nyb5r.css';
import '../../css/a/ab8bavvap.css';
import '../../css/m/mi-bpeb5i.css';
import '../../css/k/k4hybo7kk.css';
import '../../css/g/gepohwjrx.css';
import '../../css/s/scn3erfjm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="yngcailry"/><path class="u7x8adbsu"/><path class="tv-5nyb5r wm-shine"/><path class="ab8bavvap wm-k"/><path class="mi-bpeb5i wm-a"/><path class="k4hybo7kk"/><path class="gepohwjrx"/><path class="scn3erfjm wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:message-square-more"} {...others} />);
}

export default Component;
