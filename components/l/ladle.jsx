import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/obgdj6lfp.css';
import '../../css/o/of15dkeqb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="obgdj6lfp"/><path class="of15dkeqb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:ladle"} {...others} />);
}

export default Component;
