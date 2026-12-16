import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oj_k5ubru.css';
import '../../css/p/p5kgl0lwe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><rect class="oj_k5ubru"/><path class="p5kgl0lwe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"meteor-icons:credit-card"} {...others} />);
}

export default Component;
