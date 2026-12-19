import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dh-wwr87x.css';
import '../../css/k/kg6b9xb0e.css';
import '../../css/s/s6thhx8td.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dh-wwr87x"/><path class="kg6b9xb0e"/><path class="s6thhx8td"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brush-2-twotone"} {...others} />);
}

export default Component;
