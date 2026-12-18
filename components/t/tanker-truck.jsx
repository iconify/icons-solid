import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fxnnd5bsd.css';
import '../../css/q/q98zhh-3u.css';
import '../../css/v/v33nztblr.css';
import '../../css/t/t5_e7c1xj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fxnnd5bsd"/><line x1="8.5" x2="15.5" y1="16.5" y2="16.5"/><circle class="q98zhh-3u"/><circle class="v33nztblr"/><path class="t5_e7c1xj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tanker-truck"} {...others} />);
}

export default Component;
