import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zcmi0zhfu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zcmi0zhfu"/><line x1="3.25" x2="21.25" y1="16" y2="16"/><line x1="13" x2="11.25" y1="7.25" y2="9"/><line x1="15.5" x2="13.75" y1="9.75" y2="11.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sneaker"} {...others} />);
}

export default Component;
