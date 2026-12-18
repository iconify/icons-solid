import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rujds4b3h.css';
import '../../css/o/owc7js_6b.css';
import '../../css/z/z32kjtbax.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rujds4b3h"/><line x1="16.243" x2="7.757" y1="7.757" y2="16.243"/><circle class="owc7js_6b"/><circle class="z32kjtbax"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:stroke-outline"} {...others} />);
}

export default Component;
