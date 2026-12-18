import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/plumhdbzw.css';
import '../../css/j/je-b647qc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="plumhdbzw"/><path class="je-b647qc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:thumbs-down"} {...others} />);
}

export default Component;
