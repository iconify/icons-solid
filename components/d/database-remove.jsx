import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w2cbqkb-a.css';
import '../../css/b/bl0mtlbzd.css';
import '../../css/i/ipw-5peut.css';
import '../../css/f/fnvguz9wg.css';
import '../../css/y/yf7z4lzri.css';
import '../../css/d/dsp129bsy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w2cbqkb-a"/><path class="bl0mtlbzd"/><path class="ipw-5peut"/><path class="fnvguz9wg"/><path class="yf7z4lzri"/><path class="dsp129bsy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:database-remove"} {...others} />);
}

export default Component;
