import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qnevb1bzt.css';
import '../../css/l/ldhupdb9q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="qnevb1bzt"/><path class="ldhupdb9q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:pretzel-sketch"} {...others} />);
}

export default Component;
