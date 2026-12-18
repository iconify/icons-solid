import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jv3b6na5h.css';
import '../../css/i/i7m88v14d.css';
import '../../css/u/unqnoebcz.css';
import '../../css/i/i9o7qdb-d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="jv3b6na5h"/><path class="i7m88v14d"/><path class="unqnoebcz"/><path class="i9o7qdb-d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bed-double"} {...others} />);
}

export default Component;
