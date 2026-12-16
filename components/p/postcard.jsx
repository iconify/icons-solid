import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/sv2-ifb9o.css';
import '../../css/n/nckys65py.css';
import '../../css/k/k2mz0jbnp.css';
import '../../css/g/gpb198cqq.css';
import '../../css/y/yc4oovbec.css';
import '../../css/c/c22ayobjl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="sv2-ifb9o wm-shadow"/><path class="nckys65py"/><path class="k2mz0jbnp"/><path class="gpb198cqq"/><path class="yc4oovbec"/><path class="c22ayobjl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:postcard"} {...others} />);
}

export default Component;
