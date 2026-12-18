import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wdn9mbc8b.css';
import '../../css/d/djv6tlpab.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wdn9mbc8b"/><line x1="3.5" x2="6.25" y1="20.5" y2="17.75"/><line x1="18.5" x2="20.5" y1="5.5" y2="3.5"/><path class="djv6tlpab"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:heart-arrow"} {...others} />);
}

export default Component;
