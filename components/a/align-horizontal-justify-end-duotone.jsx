import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b2s1_ti_v.css';
import '../../css/c/c_agx3bzl.css';
import '../../css/v/vcujh5byb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="b2s1_ti_v"/><path class="c_agx3bzl"/><path class="b2s1_ti_v"/><path class="c_agx3bzl"/><path class="vcujh5byb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-horizontal-justify-end-duotone"} {...others} />);
}

export default Component;
