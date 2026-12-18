import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kkq-y36-i.css';
import '../../css/f/f8srk9bdu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kkq-y36-i"/><rect class="f8srk9bdu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:medical-gloves"} {...others} />);
}

export default Component;
