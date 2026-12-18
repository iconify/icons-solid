import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a8o3g4bqj.css';
import '../../css/g/ghl0q8bcv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a8o3g4bqj"/><path class="ghl0q8bcv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:www"} {...others} />);
}

export default Component;
