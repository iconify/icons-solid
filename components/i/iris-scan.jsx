import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a15wedbsg.css';
import '../../css/r/rzyzgqcqn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a15wedbsg"/><circle class="rzyzgqcqn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:iris-scan"} {...others} />);
}

export default Component;
