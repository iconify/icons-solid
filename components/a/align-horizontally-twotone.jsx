import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yxbdsi_9z.css';
import '../../css/r/r1gz84bim.css';
import '../../css/a/aq95fzbto.css';
import '../../css/d/d5dcp4oso.css';
import '../../css/c/ccxd-8bdp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yxbdsi_9z"/><path class="r1gz84bim"/><path class="aq95fzbto"/><path class="d5dcp4oso"/><path class="ccxd-8bdp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-horizontally-twotone"} {...others} />);
}

export default Component;
