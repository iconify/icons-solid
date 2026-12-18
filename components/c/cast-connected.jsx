import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nky4ubb7e.css';
import '../../css/q/qhks4cbrx.css';
import '../../css/v/v0yfvubhr.css';
import '../../css/w/w-p6q__sa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nky4ubb7e"/><path class="qhks4cbrx"/><circle class="v0yfvubhr"/><path class="w-p6q__sa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cast-connected"} {...others} />);
}

export default Component;
