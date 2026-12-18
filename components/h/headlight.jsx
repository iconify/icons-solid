import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kbvc9kbty.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kbvc9kbty"/><line x1="16.5" x2="21" y1="6.5" y2="7.75"/><line x1="16.5" x2="21" y1="10.25" y2="11.5"/><line x1="16.5" x2="21" y1="14" y2="15.25"/><line x1="16.5" x2="21" y1="17.75" y2="19"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:headlight"} {...others} />);
}

export default Component;
