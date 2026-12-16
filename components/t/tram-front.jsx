import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qcu07x36g.css';
import '../../css/z/zcw5e9b4z.css';
import '../../css/f/fv_hp49gh.css';
import '../../css/j/jhu5wgb4y.css';
import '../../css/g/gy4-vebqa.css';
import '../../css/f/fk3-j7b5e.css';
import '../../css/y/yc1-5ojmp.css';
import '../../css/w/w7t5glbdt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="qcu07x36g wm-shadow"/><path class="zcw5e9b4z"/><path class="fv_hp49gh"/><path class="jhu5wgb4y"/><path class="gy4-vebqa"/><path class="fk3-j7b5e wm-shine"/><path class="yc1-5ojmp"/><path class="w7t5glbdt wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:tram-front"} {...others} />);
}

export default Component;
