import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/u/ui1dehb2f.css';
import '../../css/k/kqi3tac5a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="ui1dehb2f"/><path class="kqi3tac5a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dislike-twotone"} {...others} />);
}

export default Component;
