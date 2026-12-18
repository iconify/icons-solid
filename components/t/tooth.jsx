import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/u/uo-pu3bxc.css';
import '../../css/h/hlj6qwb5t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="uo-pu3bxc"/><path class="hlj6qwb5t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:tooth"} {...others} />);
}

export default Component;
