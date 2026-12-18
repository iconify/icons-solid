import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i_0dggtux.css';
import '../../css/q/q0gm07par.css';
import '../../css/r/r2_9aez8w.css';
import '../../css/g/gxqst-b0x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i_0dggtux"/><circle class="q0gm07par"/><path class="r2_9aez8w"/><path class="gxqst-b0x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hand-washing"} {...others} />);
}

export default Component;
