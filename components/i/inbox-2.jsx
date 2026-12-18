import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/t/t-007b-3c.css';
import '../../css/a/asumerb4v.css';
import '../../css/k/kk1-wgbyf.css';
import '../../css/p/p37xhb2ss.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="t-007b-3c"/><path class="asumerb4v"/><path class="kk1-wgbyf"/><path class="p37xhb2ss"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:inbox-2"} {...others} />);
}

export default Component;
