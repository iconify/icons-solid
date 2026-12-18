import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g23vssbrn.css';
import '../../css/u/utrjzwbdw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g23vssbrn"/><path class="utrjzwbdw"/><line x1="12" x2="12" y1="3" y2="11.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:reboot"} {...others} />);
}

export default Component;
