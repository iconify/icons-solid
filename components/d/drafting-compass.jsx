import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/d94do7e7x.css';
import '../../css/u/uq1ivsf4x.css';
import '../../css/y/yww0gjbev.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="d94do7e7x"/><path class="uq1ivsf4x"/><path class="yww0gjbev"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:drafting-compass"} {...others} />);
}

export default Component;
