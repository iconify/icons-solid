import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/ltb2gubjm.css';
import '../../css/t/tfw0fqbja.css';
import '../../css/t/tyqe6wc3r.css';
import '../../css/y/yd5g5gb3g.css';
import '../../css/v/v0eyaibau.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ltb2gubjm wm-shadow"/><path class="tfw0fqbja"/><path class="tyqe6wc3r"/><path class="yd5g5gb3g"/><path class="v0eyaibau wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:umbrella-off"} {...others} />);
}

export default Component;
