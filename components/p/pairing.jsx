import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n5rjvcb7p.css';
import '../../css/k/kxsib4bum.css';
import '../../css/e/e9qwlmzsb.css';
import '../../css/s/su4zbuj-q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="n5rjvcb7p"/><rect class="kxsib4bum"/><line x1="5" x2="7" y1="18.25" y2="18.25"/><line x1="17" x2="19" y1="18.25" y2="18.25"/><path class="e9qwlmzsb"/><path class="su4zbuj-q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pairing"} {...others} />);
}

export default Component;
