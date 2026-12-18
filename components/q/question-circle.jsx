import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/l/l90ui-b8s.css';
import '../../css/o/o-xf1kbxa.css';
import '../../css/l/l5hci9f1o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="l90ui-b8s"/><path class="o-xf1kbxa"/><path class="l5hci9f1o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:question-circle"} {...others} />);
}

export default Component;
