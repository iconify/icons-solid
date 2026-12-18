import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/k/k_sscx1ru.css';
import '../../css/q/q8cs1ibul.css';
import '../../css/l/ljk70sb6w.css';
import '../../css/n/nxb7xfbbq.css';
import '../../css/y/y3isvyb6v.css';
import '../../css/s/srl1y_bbb.css';
import '../../css/y/yftw4cavu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="k_sscx1ru"/><path class="q8cs1ibul"/><path class="ljk70sb6w"/><path class="nxb7xfbbq"/><path class="y3isvyb6v"/><path class="srl1y_bbb"/><path class="yftw4cavu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:building"} {...others} />);
}

export default Component;
