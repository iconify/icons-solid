import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qvosu0b2k.css';
import '../../css/m/modtcnmtt.css';
import '../../css/l/ljxnb9taz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="qvosu0b2k"/><rect class="modtcnmtt"/><path class="ljxnb9taz"/><line x1="8" x2="16" y1="15.75" y2="15.75"/><line x1="8" x2="13" y1="18.5" y2="18.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:trading-card"} {...others} />);
}

export default Component;
