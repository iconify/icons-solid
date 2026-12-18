import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x3rndhn6h.css';
import '../../css/u/uu5ni6bsi.css';
import '../../css/t/tru59ob9u.css';
import '../../css/p/pfwztuqce.css';
import '../../css/y/ym1xqwsbn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x3rndhn6h"/><path class="uu5ni6bsi"/><line x1="16.5" x2="19.5" y1="10" y2="8.5"/><circle class="tru59ob9u"/><circle class="pfwztuqce"/><circle class="ym1xqwsbn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:party-popper"} {...others} />);
}

export default Component;
