import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sx19cvbis.css';
import '../../css/u/u5v40dbxi.css';
import '../../css/z/z5d6ln6sf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sx19cvbis"/><line x1="3" x2="21" y1="21" y2="21"/><path class="u5v40dbxi"/><circle class="z5d6ln6sf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:door-open"} {...others} />);
}

export default Component;
