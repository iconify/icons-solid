import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/o9w3mwstb.css';
import '../../css/b/bkf-_7b4x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="o9w3mwstb"/><path class="bkf-_7b4x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mouse-2"} {...others} />);
}

export default Component;
