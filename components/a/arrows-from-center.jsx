import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nj518gb-q.css';
import '../../css/l/lbx_638qk.css';
import '../../css/j/ji6zpssoz.css';
import '../../css/v/vpylaab4x.css';
import '../../css/k/k5cuun4bu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="12" x2="12" y1="8" y2="3.5"/><path class="nj518gb-q"/><line x1="16" x2="20.5" y1="12" y2="12"/><path class="lbx_638qk"/><line x1="12" x2="12" y1="16" y2="20.5"/><path class="ji6zpssoz"/><line x1="8" x2="3.5" y1="12" y2="12"/><path class="vpylaab4x"/><circle class="k5cuun4bu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrows-from-center"} {...others} />);
}

export default Component;
