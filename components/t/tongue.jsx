import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bs2a88bou.css';
import '../../css/a/ac4sbsb9f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bs2a88bou"/><path class="ac4sbsb9f"/><line x1="12" x2="12" y1="13.25" y2="15.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tongue"} {...others} />);
}

export default Component;
