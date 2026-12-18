import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fo0zoj3dt.css';
import '../../css/s/s49wpp4di.css';
import '../../css/f/ft4v4sbye.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fo0zoj3dt"/><path class="s49wpp4di"/><path class="ft4v4sbye"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:smart-ring"} {...others} />);
}

export default Component;
