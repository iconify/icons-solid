import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dkoj9uk9t.css';
import '../../css/o/olxpkrbch.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dkoj9uk9t"/><line x1="7" x2="17" y1="9.5" y2="20.5"/><line x1="17" x2="7" y1="9.5" y2="20.5"/><path class="olxpkrbch"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ironing-board"} {...others} />);
}

export default Component;
