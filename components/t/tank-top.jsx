import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ckpddit9z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ckpddit9z"/><line x1="5.75" x2="18.25" y1="17.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tank-top"} {...others} />);
}

export default Component;
