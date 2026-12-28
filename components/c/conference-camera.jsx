import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/dpjrkof2u.css';
import '../../css/e/e1f00hbjo.css';
import '../../css/p/psjtswb8e.css';
import '../../css/t/td70hkvla.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="dpjrkof2u"/><path class="e1f00hbjo"/><path class="psjtswb8e"/><path class="td70hkvla"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:conference-camera"} {...others} />);
}

export default Component;
