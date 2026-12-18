import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ifk3n455w.css';
import '../../css/e/ed0mbcc1z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ifk3n455w"/><line x1="3" x2="21" y1="16.25" y2="16.25"/><line x1="12" x2="12" y1="12" y2="16.25"/><line x1="7.5" x2="7.5" y1="16.25" y2="20.5"/><line x1="16.5" x2="16.5" y1="16.25" y2="20.5"/><path class="ed0mbcc1z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:firewall"} {...others} />);
}

export default Component;
