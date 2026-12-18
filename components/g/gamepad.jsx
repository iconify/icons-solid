import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/stqzdobpt.css';
import '../../css/y/ykb3u1b3w.css';
import '../../css/c/cabb2rbgp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="stqzdobpt"/><line x1="8" x2="8" y1="9.5" y2="12.5"/><line x1="6.5" x2="9.5" y1="11" y2="11"/><circle class="ykb3u1b3w"/><circle class="cabb2rbgp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gamepad"} {...others} />);
}

export default Component;
