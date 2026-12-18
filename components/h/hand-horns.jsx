import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pw-hcvbfg.css';
import '../../css/l/llw1wt2fm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pw-hcvbfg"/><line x1="10.5" x2="10.5" y1="12.75" y2="14.5"/><line x1="14" x2="14" y1="13" y2="14.5"/><line x1="17.5" x2="17.5" y1="13" y2="14.5"/><path class="llw1wt2fm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hand-horns"} {...others} />);
}

export default Component;
