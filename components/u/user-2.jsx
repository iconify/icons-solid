import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/z/zh9as8mxv.css';
import '../../css/x/xcabg1bte.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="zh9as8mxv"/><path class="xcabg1bte"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:user-2"} {...others} />);
}

export default Component;
