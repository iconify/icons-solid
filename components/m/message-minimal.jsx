import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/ohvshsacv.css';
import '../../css/g/g4xhydbgt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="ohvshsacv"/><path class="g4xhydbgt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:message-minimal"} {...others} />);
}

export default Component;
