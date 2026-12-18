import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wchg976yi.css';
import '../../css/d/deh_c4b1x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wchg976yi"/><path class="deh_c4b1x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hug"} {...others} />);
}

export default Component;
