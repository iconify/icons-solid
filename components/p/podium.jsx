import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qdc7zlb7l.css';
import '../../css/e/eg5gnpbxq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qdc7zlb7l"/><line x1="9" x2="9" y1="14.5" y2="20.5"/><line x1="15" x2="15" y1="16.5" y2="20.5"/><path class="eg5gnpbxq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:podium"} {...others} />);
}

export default Component;
