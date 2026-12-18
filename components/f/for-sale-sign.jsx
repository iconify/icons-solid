import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xenisvv4a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="5" x2="5" y1="3" y2="21"/><line x1="5" x2="19.5" y1="5" y2="5"/><line x1="10" x2="10" y1="5" y2="8"/><line x1="16.5" x2="16.5" y1="5" y2="8"/><rect class="xenisvv4a"/><line x1="11" x2="15.5" y1="11.75" y2="11.75"/><line x1="3" x2="7" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:for-sale-sign"} {...others} />);
}

export default Component;
