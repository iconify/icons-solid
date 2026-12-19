import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dz1yhzb0y.css';
import '../../css/g/g7seq7bqj.css';
import '../../css/b/bxoepibpe.css';
import '../../css/i/ieke-tyhf.css';
import '../../css/v/v4u5abb6g.css';
import '../../css/i/ij3kyrvpy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dz1yhzb0y"/><path class="g7seq7bqj"/><path class="bxoepibpe"/><path class="ieke-tyhf"/><path class="v4u5abb6g"/><path class="ij3kyrvpy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gemini-2-twotone"} {...others} />);
}

export default Component;
