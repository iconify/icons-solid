import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/znqoszb9u.css';
import '../../css/v/vhylgtbow.css';
import '../../css/k/ktvcnnbwk.css';
import '../../css/a/am7e-zb7u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="znqoszb9u"/><path class="vhylgtbow"/><line x1="4" x2="20" y1="5.5" y2="5.5"/><path class="ktvcnnbwk"/><path class="am7e-zb7u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:money-transfer-clock"} {...others} />);
}

export default Component;
