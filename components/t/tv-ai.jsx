import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/f/f8clb2btp.css';
import '../../css/i/i_azl5b1h.css';
import '../../css/s/sx625f9ax.css';
import '../../css/f/fq6_n3b8y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="f8clb2btp"/><path class="i_azl5b1h"/><path class="sx625f9ax"/><path class="fq6_n3b8y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:tv-ai"} {...others} />);
}

export default Component;
