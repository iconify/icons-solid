import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/k/k283tnbhp.css';
import '../../css/d/d3wyhzhbg.css';
import '../../css/a/aou6ynb5l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="k283tnbhp wm-k"/><path class="d3wyhzhbg wm-k"/><path class="aou6ynb5l wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lion-head-gloss"} {...others} />);
}

export default Component;
