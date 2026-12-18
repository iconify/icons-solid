import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i35y3rbrl.css';
import '../../css/n/nbelesbbi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i35y3rbrl"/><path class="nbelesbbi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:heart-crack"} {...others} />);
}

export default Component;
