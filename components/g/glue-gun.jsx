import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zeo489fwr.css';
import '../../css/r/r5w3n2b9g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="zeo489fwr"/><path class="r5w3n2b9g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:glue-gun"} {...others} />);
}

export default Component;
