import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bdnzmt7qj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bdnzmt7qj"/><line x1="13.75" x2="16.25" y1="6.75" y2="9.25"/><line x1="12" x2="20" y1="20" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:edit-line"} {...others} />);
}

export default Component;
