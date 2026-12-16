import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/zaliobbbj.css';
import '../../css/p/p7fc7_n6y.css';
import '../../css/e/e5h9d4bmb.css';
import '../../css/k/k3gmfcw9m.css';
import '../../css/m/m2kbb-rfq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow zaliobbbj"/><path class="p7fc7_n6y wm-shadow"/><path class="e5h9d4bmb"/><path class="k3gmfcw9m"/><path class="m2kbb-rfq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:cake"} {...others} />);
}

export default Component;
