import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xun94vvon.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xun94vvon"/><line x1="7.25" x2="5.75" y1="18.75" y2="20.5"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:alarm-clock-off"} {...others} />);
}

export default Component;
