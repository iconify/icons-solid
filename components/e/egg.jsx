import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jidna6p8e.css';
import '../../css/v/vf6mdkbix.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jidna6p8e"/><path class="vf6mdkbix"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:egg"} {...others} />);
}

export default Component;
