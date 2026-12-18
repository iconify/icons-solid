import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/o37wshvaz.css';
import '../../css/u/ug3qz4b9c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="o37wshvaz"/><path class="ug3qz4b9c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:location-pin"} {...others} />);
}

export default Component;
