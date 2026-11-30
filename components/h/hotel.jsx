import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rz9hcwijy.css';
import '../../css/m/mbhc3dbbi.css';
import '../../css/q/qgywqhn8u.css';
import '../../css/d/dr6nyhb0u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rz9hcwijy"/><path class="mbhc3dbbi"/><path class="qgywqhn8u"/><path class="dr6nyhb0u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hotel"} {...others} />);
}

export default Component;
