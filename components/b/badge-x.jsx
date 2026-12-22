import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qefgc2b3p.css';
import '../../css/e/ekj-itb5y.css';
import '../../css/o/ou26tld2l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="qefgc2b3p"/><path class="ekj-itb5y"/><path class="ou26tld2l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:badge-x"} {...others} />);
}

export default Component;
