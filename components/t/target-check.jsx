import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ae9hytb0m.css';
import '../../css/j/joidn9qeu.css';
import '../../css/b/b42h9vb7b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ae9hytb0m"/><path class="joidn9qeu"/><path class="b42h9vb7b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:target-check"} {...others} />);
}

export default Component;
