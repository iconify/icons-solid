import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cvdxvioxm.css';
import '../../css/l/ltpk4vtrt.css';
import '../../css/n/n-om-ccpu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cvdxvioxm"/><path class="ltpk4vtrt"/><path class="n-om-ccpu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-square-broken"} {...others} />);
}

export default Component;
