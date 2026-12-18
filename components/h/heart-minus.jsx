import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nbelesbbi.css';
import '../../css/l/lzi1sccmr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nbelesbbi"/><path class="lzi1sccmr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:heart-minus"} {...others} />);
}

export default Component;
