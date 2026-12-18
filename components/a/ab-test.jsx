import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q--hylc4u.css';
import '../../css/a/a525xetrr.css';
import '../../css/d/d0fdbdb5j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q--hylc4u"/><line x1="4.5" x2="9" y1="14" y2="14"/><path class="a525xetrr"/><path class="d0fdbdb5j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ab-test"} {...others} />);
}

export default Component;
