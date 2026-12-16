import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/ie4bjhzaj.css';
import '../../css/p/p5s5_nbyg.css';
import '../../css/o/o7yx7jb5n.css';
import '../../css/f/foo559qnk.css';
import '../../css/b/byjar2uyx.css';
import '../../css/w/wneoubc6n.css';
import '../../css/h/hvxllj90v.css';
import '../../css/e/eqy7q8bts.css';
import '../../css/o/obqcl2btm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ie4bjhzaj"/><path class="p5s5_nbyg"/><path class="o7yx7jb5n"/><path class="foo559qnk wm-shine"/><path class="byjar2uyx wm-k"/><path class="wm-a wneoubc6n"/><path class="hvxllj90v"/><path class="eqy7q8bts"/><path class="obqcl2btm wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:tv-minimal"} {...others} />);
}

export default Component;
