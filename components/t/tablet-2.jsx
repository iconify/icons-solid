import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/d68webx-i.css';
import '../../css/a/ai7hpfbev.css';
import '../../css/u/uqagd5bxf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="d68webx-i"/><path class="ai7hpfbev"/><path class="uqagd5bxf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:tablet-2"} {...others} />);
}

export default Component;
