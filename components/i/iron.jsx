import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zg89dybpb.css';
import '../../css/f/f0y0-8ruf.css';
import '../../css/x/xlpfrybyh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="zg89dybpb"/><path class="f0y0-8ruf"/><path class="xlpfrybyh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:iron"} {...others} />);
}

export default Component;
