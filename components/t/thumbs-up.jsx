import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xy0wkskjo.css';
import '../../css/n/nxmta2bnp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xy0wkskjo"/><path class="nxmta2bnp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:thumbs-up"} {...others} />);
}

export default Component;
