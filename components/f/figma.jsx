import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/l/l0jcdu80l.css';
import '../../css/l/l4dixdb6z.css';
import '../../css/s/s2810z3jp.css';
import '../../css/y/y-dexwwil.css';
import '../../css/k/kaxzd3bta.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="l0jcdu80l"/><path class="l4dixdb6z"/><path class="s2810z3jp"/><path class="y-dexwwil"/><path class="kaxzd3bta"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:figma"} {...others} />);
}

export default Component;
