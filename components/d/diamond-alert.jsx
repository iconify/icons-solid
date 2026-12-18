import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/l2fptdbtj.css';
import '../../css/y/y6mnraclf.css';
import '../../css/r/re4k95nsi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="l2fptdbtj"/><path class="y6mnraclf"/><path class="re4k95nsi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:diamond-alert"} {...others} />);
}

export default Component;
