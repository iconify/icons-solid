import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xy3nfobms.css';
import '../../css/r/rtdpbcxdo.css';
import '../../css/k/kozof-gqr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xy3nfobms"/><circle class="rtdpbcxdo"/><circle class="kozof-gqr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:users-plus"} {...others} />);
}

export default Component;
