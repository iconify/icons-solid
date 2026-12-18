import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-0w7abnw.css';
import '../../css/x/x9c0cgb-e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="14" x2="20" y1="10" y2="4"/><path class="b-0w7abnw"/><line x1="10" x2="4" y1="14" y2="20"/><path class="x9c0cgb-e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrows-expand"} {...others} />);
}

export default Component;
