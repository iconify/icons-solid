import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lsdzv-bsb.css';
import '../../css/v/vu_8u4buf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lsdzv-bsb"/><path class="vu_8u4buf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:folders"} {...others} />);
}

export default Component;
