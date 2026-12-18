import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i2sy5lbzj.css';
import '../../css/r/r9cjmwpnb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="i2sy5lbzj"/><path class="r9cjmwpnb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:eye"} {...others} />);
}

export default Component;
