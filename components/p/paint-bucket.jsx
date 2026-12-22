import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gcp7yi9px.css';
import '../../css/r/rwkrgobga.css';
import '../../css/l/l3dp4vbjf.css';
import '../../css/j/j_6vczm2z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="gcp7yi9px"/><path class="rwkrgobga"/><path class="l3dp4vbjf"/><path class="j_6vczm2z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:paint-bucket"} {...others} />);
}

export default Component;
