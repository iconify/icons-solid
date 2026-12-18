import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zmdvl4bfg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zmdvl4bfg"/><line x1="12" x2="12" y1="8.5" y2="15.5"/><line x1="8.5" x2="15.5" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:data-saver"} {...others} />);
}

export default Component;
