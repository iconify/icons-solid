import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w30678opo.css';
import '../../css/x/xuf_i1h8l.css';
import '../../css/h/hk7iusfqv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="w30678opo"/><path class="xuf_i1h8l"/><path class="hk7iusfqv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mail-x"} {...others} />);
}

export default Component;
