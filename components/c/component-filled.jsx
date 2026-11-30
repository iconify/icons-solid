import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a2rec87_x.css';
import '../../css/f/fb7c6pbnp.css';
import '../../css/r/r8c0q8b_k.css';
import '../../css/z/zjxaje74m.css';
import '../../css/l/ldhnnmleu.css';
import '../../css/r/rltcwwbsd.css';
import '../../css/g/gnzsl5nyp.css';
import '../../css/d/dse53k6rb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="a2rec87_x"/><path class="fb7c6pbnp"/><path class="r8c0q8b_k"/><path class="zjxaje74m"/><path class="ldhnnmleu"/><path class="rltcwwbsd"/><path class="gnzsl5nyp"/><path class="dse53k6rb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:component-filled"} {...others} />);
}

export default Component;
