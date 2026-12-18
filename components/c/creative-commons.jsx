import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kus4tfbxp.css';
import '../../css/k/k0j0csbnh.css';
import '../../css/y/ya7wy4bqx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kus4tfbxp"/><path class="k0j0csbnh"/><path class="ya7wy4bqx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:creative-commons"} {...others} />);
}

export default Component;
