import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gj2xwacft.css';
import '../../css/d/dx06t346e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gj2xwacft"/><path class="dx06t346e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:nachos"} {...others} />);
}

export default Component;
