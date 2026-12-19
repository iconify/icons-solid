import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kaneucc_s.css';
import '../../css/k/kd6fwzeep.css';
import '../../css/x/xcja4qb9i.css';
import '../../css/z/z5r515bkv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kaneucc_s"/><path class="kd6fwzeep"/><path class="xcja4qb9i"/><path class="z5r515bkv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-center-twotone"} {...others} />);
}

export default Component;
