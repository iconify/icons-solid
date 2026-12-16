import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/l/lyormur1v.css';
import '../../css/u/u5u04w3ms.css';
import '../../css/v/v8ux2nukm.css';
import '../../css/j/jshrkob6u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="lyormur1v wm-deco"/><path class="u5u04w3ms wm-deco"/><path class="v8ux2nukm wm-deco"/><path class="jshrkob6u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:pretzel-blueprint"} {...others} />);
}

export default Component;
