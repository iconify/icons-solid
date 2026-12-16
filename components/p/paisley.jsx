import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/g/gah4hwgsl.css';
import '../../css/q/qkive-b3s.css';
import '../../css/n/noieicbes.css';
import '../../css/g/g3um9ot_a.css';
import '../../css/u/ukxphvb9w.css';
import '../../css/f/fvkfv0-fi.css';
import '../../css/q/q780rnbpn.css';
import '../../css/h/h9qklwt5a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="gah4hwgsl wm-shadow"/><path class="qkive-b3s"/><path class="noieicbes"/><path class="g3um9ot_a wm-a"/><path class="ukxphvb9w wm-a"/><path class="fvkfv0-fi wm-shine"/><path class="q780rnbpn"/><path class="h9qklwt5a wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:paisley"} {...others} />);
}

export default Component;
