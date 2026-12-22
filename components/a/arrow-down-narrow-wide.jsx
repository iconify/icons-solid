import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/l/l76jubbgd.css';
import '../../css/k/ks-1mubdp.css';
import '../../css/s/subdtuwhr.css';
import '../../css/f/f8v3rfbip.css';
import '../../css/t/tlvjy4iqw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="l76jubbgd"/><path class="ks-1mubdp"/><path class="subdtuwhr"/><path class="f8v3rfbip"/><path class="tlvjy4iqw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:arrow-down-narrow-wide"} {...others} />);
}

export default Component;
