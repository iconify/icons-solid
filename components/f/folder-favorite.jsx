import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/to-5kdesz.css';
import '../../css/x/xbbltbbfa.css';
import '../../css/c/ca0dtgbba.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="to-5kdesz"><path class="xbbltbbfa"/><path class="ca0dtgbba"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:folder-favorite"} {...others} />);
}

export default Component;
