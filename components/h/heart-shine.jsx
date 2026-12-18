import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/arn2n2b-u.css';
import '../../css/b/bb6x8ebna.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="arn2n2b-u"/><path class="bb6x8ebna"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:heart-shine"} {...others} />);
}

export default Component;
