import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mai1bmbvh.css';
import '../../css/i/ip2rkacvw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="mai1bmbvh"/><path class="ip2rkacvw"/><line x1="7.25" x2="5.75" y1="18.75" y2="20.5"/><line x1="16.75" x2="18.25" y1="18.75" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:alarm-snooze"} {...others} />);
}

export default Component;
