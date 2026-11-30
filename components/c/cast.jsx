import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vl6aeac9a.css';
import '../../css/c/c8kpoij-n.css';
import '../../css/u/u1uuatr8j.css';
import '../../css/t/tzp1vjbbo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="vl6aeac9a"/><path class="c8kpoij-n"/><path class="u1uuatr8j"/><path class="tzp1vjbbo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cast"} {...others} />);
}

export default Component;
