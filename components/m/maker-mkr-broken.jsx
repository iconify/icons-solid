import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zbyer0bvj.css';
import '../../css/h/hjnc-s38a.css';
import '../../css/u/uvukslrpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zbyer0bvj"/><path class="hjnc-s38a"/><path class="uvukslrpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maker-mkr-broken"} {...others} />);
}

export default Component;
