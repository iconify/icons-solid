import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o9j0d4xbo.css';
import '../../css/r/rebdgbcjh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="o9j0d4xbo"/><line x1="5" x2="19" y1="7.5" y2="7.5"/><line x1="5" x2="19" y1="16.5" y2="16.5"/><path class="rebdgbcjh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:oil-barrel"} {...others} />);
}

export default Component;
