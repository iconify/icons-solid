import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/scryy9bur.css';
import '../../css/w/w8xh5sbeq.css';
import '../../css/p/pxm31nsma.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="scryy9bur"/><path class="w8xh5sbeq"/><path class="pxm31nsma"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:heading"} {...others} />);
}

export default Component;
