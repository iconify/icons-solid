import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qe4aygb1k.css';
import '../../css/q/qh98ogdsw.css';
import '../../css/o/o0b2wpb4n.css';
import '../../css/u/uol2t9bvu.css';
import '../../css/u/uudzidbuk.css';
import '../../css/i/in7ha9bup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="qe4aygb1k wm-shadow"/><path class="qh98ogdsw"/><path class="o0b2wpb4n"/><path class="uol2t9bvu"/><path class="uudzidbuk"/><path class="in7ha9bup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:ferris-wheel"} {...others} />);
}

export default Component;
