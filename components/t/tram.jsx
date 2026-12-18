import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y7_lqzb0a.css';
import '../../css/n/ns5az7bol.css';
import '../../css/b/b-k0oxbhk.css';
import '../../css/z/zsfl1cc8n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="y7_lqzb0a"/><path class="ns5az7bol"/><line x1="5" x2="19" y1="11.5" y2="11.5"/><circle class="b-k0oxbhk"/><circle class="zsfl1cc8n"/><line x1="8" x2="6.5" y1="19" y2="21"/><line x1="16" x2="17.5" y1="19" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tram"} {...others} />);
}

export default Component;
