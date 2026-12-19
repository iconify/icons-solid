import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gqm8_pbpr.css';
import '../../css/f/fwvcy3bxb.css';
import '../../css/e/eecky977a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gqm8_pbpr"/><path class="fwvcy3bxb"/><path class="eecky977a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:simcard-3-bulk"} {...others} />);
}

export default Component;
