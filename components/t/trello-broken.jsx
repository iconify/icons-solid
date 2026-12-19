import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/x/xm9rke1pr.css';
import '../../css/x/xak9q5bda.css';
import '../../css/c/cvj4qwjqw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="xm9rke1pr"/><path class="xak9q5bda"/><path class="cvj4qwjqw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trello-broken"} {...others} />);
}

export default Component;
