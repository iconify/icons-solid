import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wwmls1u4e.css';
import '../../css/p/paaajx13r.css';
import '../../css/h/hlfm8cccl.css';
import '../../css/u/un126vbte.css';
import '../../css/q/qi4us4gvu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wwmls1u4e"/><path class="paaajx13r"/><path class="hlfm8cccl"/><path class="un126vbte"/><path class="qi4us4gvu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-pos-twotone"} {...others} />);
}

export default Component;
