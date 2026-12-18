import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/srkx9mfqx.css';
import '../../css/e/ee9yz7bqo.css';
import '../../css/v/vkshp7foe.css';
import '../../css/w/wxjgntb5f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="srkx9mfqx"/><line x1="3" x2="21" y1="12.5" y2="12.5"/><rect class="ee9yz7bqo"/><line x1="7" x2="10" y1="18.25" y2="18.25"/><circle class="vkshp7foe"/><circle class="wxjgntb5f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:docking-station"} {...others} />);
}

export default Component;
