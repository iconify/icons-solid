import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dhpebtbbb.css';
import '../../css/k/kvxdo88ki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dhpebtbbb"/><path class="kvxdo88ki"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:toggle-off-circle"} {...others} />);
}

export default Component;
