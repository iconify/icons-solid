import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rzhlzz8gw.css';
import '../../css/n/nmngjvd6c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rzhlzz8gw"/><path class="nmngjvd6c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:brush"} {...others} />);
}

export default Component;
