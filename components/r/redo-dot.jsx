import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o5bhkgbjf.css';
import '../../css/p/pizivf--y.css';
import '../../css/a/a40-q4jhw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="o5bhkgbjf"/><path class="pizivf--y"/><path class="a40-q4jhw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:redo-dot"} {...others} />);
}

export default Component;
