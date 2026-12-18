import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n0aeedczc.css';
import '../../css/c/cgt_nj93v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n0aeedczc"/><path class="cgt_nj93v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:files"} {...others} />);
}

export default Component;
