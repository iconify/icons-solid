import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b_lmneb2h.css';
import '../../css/f/fi4p5ibqo.css';
import '../../css/j/jy2u6qbys.css';
import '../../css/x/xfz980b1c.css';
import '../../css/y/yuoe_2brr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="b_lmneb2h"/><path class="fi4p5ibqo"/><path class="jy2u6qbys"/><path class="xfz980b1c"/><path class="yuoe_2brr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:audio-lines"} {...others} />);
}

export default Component;
