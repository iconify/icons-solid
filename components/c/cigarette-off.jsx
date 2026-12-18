import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q-kxmudxq.css';
import '../../css/b/b4k0smbsg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q-kxmudxq"/><line x1="7.5" x2="7.5" y1="13" y2="18"/><path class="b4k0smbsg"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cigarette-off"} {...others} />);
}

export default Component;
