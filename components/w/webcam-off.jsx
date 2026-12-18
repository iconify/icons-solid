import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_35vybhu.css';
import '../../css/r/r09zn5fmg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g_35vybhu"/><path class="r09zn5fmg"/><line x1="12" x2="12" y1="17" y2="20.5"/><line x1="8" x2="16" y1="20.5" y2="20.5"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:webcam-off"} {...others} />);
}

export default Component;
