import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dd-tssbeh.css';
import '../../css/z/z76mbvbau.css';
import '../../css/q/qpshaqnsz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="dd-tssbeh"/><line x1="6" x2="12" y1="9.5" y2="9.5"/><rect class="z76mbvbau"/><path class="qpshaqnsz"/><line x1="13.5" x2="18" y1="15.25" y2="15.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cheque"} {...others} />);
}

export default Component;
