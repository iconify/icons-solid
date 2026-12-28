import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k3emyvgtw.css';
import '../../css/q/qqr2shsqc.css';
import '../../css/k/k02_vp_gl.css';
import '../../css/r/r0edwabcj.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="k3emyvgtw"/><path class="qqr2shsqc"/><path class="k02_vp_gl"/><path class="r0edwabcj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ve-4x3"} {...others} />);
}

export default Component;
