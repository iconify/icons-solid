import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tfxbqpbok.css';
import '../../css/a/afkqqpodz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tfxbqpbok"/><path class="afkqqpodz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:stud-finder"} {...others} />);
}

export default Component;
