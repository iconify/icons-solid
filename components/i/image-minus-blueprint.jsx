import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/b/bi2u364tk.css';
import '../../css/v/vze4wuf6n.css';
import '../../css/u/ubc7dibpo.css';
import '../../css/h/h-vi4fbem.css';
import '../../css/d/diem2yxyi.css';
import '../../css/a/aa389ak4h.css';
import '../../css/q/qe6ivpbpt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="bi2u364tk wm-deco"/><path class="vze4wuf6n wm-deco"/><path class="ubc7dibpo wm-k"/><path class="h-vi4fbem wm-a"/><path class="diem2yxyi wm-s"/><path class="aa389ak4h wm-k"/><path class="qe6ivpbpt wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:image-minus-blueprint"} {...others} />);
}

export default Component;
