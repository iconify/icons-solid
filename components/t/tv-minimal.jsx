import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/p/pqe--eb1i.css';
import '../../css/t/t7ij6cx3i.css';
import '../../css/g/g9ce37b4t.css';
import '../../css/f/fcv1zwxpy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="pqe--eb1i wm-shadow"/><path class="t7ij6cx3i wm-shadow"/><path class="g9ce37b4t"/><path class="fcv1zwxpy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:tv-minimal"} {...others} />);
}

export default Component;
