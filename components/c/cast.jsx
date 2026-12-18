import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/tinnjkbqf.css';
import '../../css/p/p33kl6bob.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="tinnjkbqf"/><path class="p33kl6bob"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cast"} {...others} />);
}

export default Component;
