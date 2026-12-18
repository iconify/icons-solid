import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u1t7jqjif.css';
import '../../css/l/l5mzz8bog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u1t7jqjif"/><path class="l5mzz8bog"/><line x1="8.5" x2="13" y1="11.5" y2="11.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:file-draft"} {...others} />);
}

export default Component;
