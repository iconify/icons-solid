import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gm7ijbwhr.css';
import '../../css/v/v3io3_bqx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gm7ijbwhr"/><line x1="12" x2="12" y1="13.5" y2="16.5"/><line x1="7" x2="17" y1="13.5" y2="13.5"/><path class="v3io3_bqx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:camp-stove"} {...others} />);
}

export default Component;
