import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f6a2b45lj.css';
import '../../css/v/vq0f4qbcf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f6a2b45lj"/><line x1="3" x2="8.5" y1="8.5" y2="8.5"/><path class="vq0f4qbcf"/><line x1="2.75" x2="21.25" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ruins"} {...others} />);
}

export default Component;
