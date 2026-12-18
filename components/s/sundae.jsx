import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e9m9ivbwo.css';
import '../../css/f/f9uc6zb5i.css';
import '../../css/q/q1dqm5g6j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e9m9ivbwo"/><line x1="4.5" x2="19.5" y1="12" y2="12"/><path class="f9uc6zb5i"/><circle class="q1dqm5g6j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sundae"} {...others} />);
}

export default Component;
