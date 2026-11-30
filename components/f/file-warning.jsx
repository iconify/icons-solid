import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n-7a_ebed.css';
import '../../css/u/ukrv8ebxm.css';
import '../../css/m/m6jbombcx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="n-7a_ebed"/><path class="ukrv8ebxm"/><path class="m6jbombcx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-warning"} {...others} />);
}

export default Component;
