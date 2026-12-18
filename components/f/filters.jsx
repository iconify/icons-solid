import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/ks09m_b_f.css';
import '../../css/z/z2b4anfhn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ks09m_b_f"/><path class="z2b4anfhn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:filters"} {...others} />);
}

export default Component;
