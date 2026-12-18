import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fk-6o98mj.css';
import '../../css/i/i26luuxgh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fk-6o98mj"/><line x1="12" x2="12" y1="16.5" y2="20.5"/><line x1="8" x2="16" y1="20.5" y2="20.5"/><path class="i26luuxgh"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:screen-share-off"} {...others} />);
}

export default Component;
