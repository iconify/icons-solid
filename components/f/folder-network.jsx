import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vm42qrblu.css';
import '../../css/f/f1zsc8cgk.css';
import '../../css/n/n2ulyl8ym.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="vm42qrblu"/><path class="f1zsc8cgk"/><path class="n2ulyl8ym"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-network"} {...others} />);
}

export default Component;
