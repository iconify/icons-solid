import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yr90mx9ep.css';
import '../../css/t/tr9v0vb9z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yr90mx9ep"/><path class="tr9v0vb9z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:branch"} {...others} />);
}

export default Component;
