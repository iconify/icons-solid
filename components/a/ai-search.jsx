import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/st-cfobvf.css';
import '../../css/o/ov-j81gyz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="st-cfobvf"/><line x1="15.8" x2="20.75" y1="15.8" y2="20.75"/><path class="ov-j81gyz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ai-search"} {...others} />);
}

export default Component;
