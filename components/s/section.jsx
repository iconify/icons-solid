import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xgdu-ro3o.css';
import '../../css/g/g8t-r9bja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xgdu-ro3o"/><path class="g8t-r9bja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:section"} {...others} />);
}

export default Component;
