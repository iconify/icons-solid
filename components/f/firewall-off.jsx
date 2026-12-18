import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y504--bgm.css';
import '../../css/y/y406hcs2c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y504--bgm"/><line x1="7.5" x2="7.5" y1="16.25" y2="20.5"/><path class="y406hcs2c"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:firewall-off"} {...others} />);
}

export default Component;
