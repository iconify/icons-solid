import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/asay9zqnd.css';
import '../../css/n/ng7k4cb1d.css';
import '../../css/u/uro87dbly.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="asay9zqnd"/><path class="ng7k4cb1d"/><path class="uro87dbly"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gap-horizontal"} {...others} />);
}

export default Component;
