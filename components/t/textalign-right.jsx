import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f9j156bja.css';
import '../../css/u/ufter-yrf.css';
import '../../css/f/fedpg_vtg.css';
import '../../css/f/filyedt1a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f9j156bja"/><path class="ufter-yrf"/><path class="fedpg_vtg"/><path class="filyedt1a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-right"} {...others} />);
}

export default Component;
