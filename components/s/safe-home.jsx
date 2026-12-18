import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/p/pesylhb6l.css';
import '../../css/q/q1omeb0pz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="pesylhb6l"/><path class="q1omeb0pz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:safe-home"} {...others} />);
}

export default Component;
