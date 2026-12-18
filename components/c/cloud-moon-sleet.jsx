import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ic5f75rby.css';
import '../../css/g/guee17bts.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ic5f75rby"/><line x1="13" x2="12" y1="18" y2="21"/><circle class="guee17bts"/><line x1="20.5" x2="19.5" y1="18" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-moon-sleet"} {...others} />);
}

export default Component;
