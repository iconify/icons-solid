import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/n/nj16oj5pc.css';
import '../../css/p/pbn8dtvof.css';
import '../../css/v/vze4wuf6n.css';
import '../../css/j/jlnml0bwi.css';
import '../../css/i/ia7bsjjqh.css';
import '../../css/h/hxkpyg88h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="nj16oj5pc wm-deco"/><path class="pbn8dtvof wm-deco"/><path class="vze4wuf6n wm-deco"/><path class="jlnml0bwi wm-k"/><path class="ia7bsjjqh wm-a"/><path class="hxkpyg88h wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:person-cycling-blueprint"} {...others} />);
}

export default Component;
