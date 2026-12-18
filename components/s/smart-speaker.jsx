import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q2iw9zbiv.css';
import '../../css/a/advs39hvw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q2iw9zbiv"/><path class="advs39hvw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:smart-speaker"} {...others} />);
}

export default Component;
