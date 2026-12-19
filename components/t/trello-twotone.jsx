import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/finqymbdi.css';
import '../../css/p/p2x2_zbav.css';
import '../../css/h/hmu5qyblh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="finqymbdi"/><path class="p2x2_zbav"/><path class="hmu5qyblh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trello-twotone"} {...others} />);
}

export default Component;
