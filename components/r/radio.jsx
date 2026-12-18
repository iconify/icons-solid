import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qtu1syx7m.css';
import '../../css/f/fgtowt2od.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="qtu1syx7m"/><line x1="6.5" x2="16.5" y1="8" y2="3.5"/><circle class="fgtowt2od"/><line x1="14" x2="17.5" y1="12.5" y2="12.5"/><line x1="14" x2="17.5" y1="16" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:radio"} {...others} />);
}

export default Component;
