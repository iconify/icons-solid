import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eqc9j7bjo.css';
import '../../css/m/mrg81s1xm.css';
import '../../css/c/c97nzwykn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="eqc9j7bjo"/><path class="mrg81s1xm"/><path class="c97nzwykn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pocket-compass"} {...others} />);
}

export default Component;
