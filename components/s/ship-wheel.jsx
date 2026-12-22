import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oa1l8ublz.css';
import '../../css/b/b7btu3cci.css';
import '../../css/x/xq1bwkbse.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="oa1l8ublz"/><path class="b7btu3cci"/><path class="xq1bwkbse"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ship-wheel"} {...others} />);
}

export default Component;
