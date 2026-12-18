import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ckmyi-b5d.css';
import '../../css/s/skm50jbxj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ckmyi-b5d"/><path class="skm50jbxj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:document"} {...others} />);
}

export default Component;
