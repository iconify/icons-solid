import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gv14qwcnk.css';
import '../../css/e/ecwqfe6lm.css';
import '../../css/c/c4reupfti.css';
import '../../css/j/jucztcb7q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="gv14qwcnk"/><path class="ecwqfe6lm"/><path class="c4reupfti"/><path class="jucztcb7q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:user-x"} {...others} />);
}

export default Component;
