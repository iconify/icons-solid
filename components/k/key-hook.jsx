import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jtay72bae.css';
import '../../css/w/wsr4oebbo.css';
import '../../css/n/n72rw4b2e.css';
import '../../css/v/vme-v-b9x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jtay72bae"/><path class="wsr4oebbo"/><line x1="12" x2="12" y1="6.5" y2="8"/><circle class="n72rw4b2e"/><path class="vme-v-b9x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:key-hook"} {...others} />);
}

export default Component;
