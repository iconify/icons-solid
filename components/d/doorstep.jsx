import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c_ovkjbsn.css';
import '../../css/n/n2w70-buk.css';
import '../../css/m/m6isicimu.css';
import '../../css/i/i0zt78ivk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c_ovkjbsn"/><path class="n2w70-buk"/><path class="m6isicimu"/><circle class="i0zt78ivk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:doorstep"} {...others} />);
}

export default Component;
