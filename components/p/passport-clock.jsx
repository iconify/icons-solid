import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c9up3lbct.css';
import '../../css/a/a-_0tzb4d.css';
import '../../css/q/q7f0v55mt.css';
import '../../css/a/am7e-zb7u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c9up3lbct"/><path class="a-_0tzb4d"/><line x1="7.25" x2="16.75" y1="9.75" y2="9.75"/><path class="q7f0v55mt"/><path class="am7e-zb7u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:passport-clock"} {...others} />);
}

export default Component;
