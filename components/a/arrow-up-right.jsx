import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y1-tpkzka.css';
import '../../css/u/uvur16ugg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y1-tpkzka"/><path class="uvur16ugg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-up-right"} {...others} />);
}

export default Component;
