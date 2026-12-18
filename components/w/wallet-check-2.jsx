import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zd30uqhln.css';
import '../../css/c/ctr4xsb8m.css';
import '../../css/w/w9gl3obap.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zd30uqhln"/><path class="ctr4xsb8m"/><path class="w9gl3obap"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wallet-check-2"} {...others} />);
}

export default Component;
