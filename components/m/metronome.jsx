import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bst4bgerk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bst4bgerk"/><line x1="6" x2="18" y1="16" y2="16"/><line x1="12" x2="17.5" y1="16" y2="5.5"/><line x1="12.25" x2="15.25" y1="12" y2="13.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:metronome"} {...others} />);
}

export default Component;
