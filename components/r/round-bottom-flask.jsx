import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yykx9_b9u.css';
import '../../css/b/bpnpvac6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yykx9_b9u"/><line x1="9" x2="15" y1="3.5" y2="3.5"/><line x1="5.83" x2="18.17" y1="15.5" y2="15.5"/><circle class="bpnpvac6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:round-bottom-flask"} {...others} />);
}

export default Component;
