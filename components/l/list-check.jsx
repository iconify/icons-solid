import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n4bk8xbmp.css';
import '../../css/d/d1hzmpbhx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n4bk8xbmp"/><path class="d1hzmpbhx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:list-check"} {...others} />);
}

export default Component;
