import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/n5irx7byo.css';
import '../../css/c/cqhnobo2k.css';
import '../../css/j/jnr04acqi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="n5irx7byo"/><path class="cqhnobo2k"/><path class="jnr04acqi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:message-square-quote"} {...others} />);
}

export default Component;
