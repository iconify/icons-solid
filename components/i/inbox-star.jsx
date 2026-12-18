import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/w/w9f_ayb1k.css';
import '../../css/n/nnr-p6bue.css';
import '../../css/z/ztpb30a5y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="w9f_ayb1k"/><path class="nnr-p6bue"/><path class="ztpb30a5y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:inbox-star"} {...others} />);
}

export default Component;
