import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cgb6m1byh.css';
import '../../css/b/b-0w7abnw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cgb6m1byh"/><line x1="11" x2="20" y1="13" y2="4"/><path class="b-0w7abnw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:external-link"} {...others} />);
}

export default Component;
