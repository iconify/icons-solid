import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lzn3f_pzn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lzn3f_pzn"/><line x1="7.75" x2="16.25" y1="13.25" y2="13.25"/><line x1="7.75" x2="16.25" y1="18" y2="18"/><line x1="7.75" x2="7.75" y1="11.5" y2="20.5"/><line x1="12" x2="12" y1="11.5" y2="20.5"/><line x1="16.25" x2="16.25" y1="11.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:garden-gate"} {...others} />);
}

export default Component;
