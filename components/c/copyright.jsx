import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kgboqa7fa.css';
import '../../css/p/pxmf5gtzp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kgboqa7fa"/><path class="pxmf5gtzp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:copyright"} {...others} />);
}

export default Component;
