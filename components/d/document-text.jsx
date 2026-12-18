import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_fyq4z4x.css';
import '../../css/o/oxhs_p4zw.css';
import '../../css/s/skm50jbxj.css';
import '../../css/c/ckmyi-b5d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g_fyq4z4x"/><path class="oxhs_p4zw"/><path class="skm50jbxj"/><path class="ckmyi-b5d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:document-text"} {...others} />);
}

export default Component;
