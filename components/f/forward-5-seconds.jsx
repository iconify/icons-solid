import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z0-8mhbla.css';
import '../../css/t/tlsnpek1e.css';
import '../../css/n/nc0pm00kg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z0-8mhbla"/><path class="tlsnpek1e"/><path class="nc0pm00kg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:forward-5-seconds"} {...others} />);
}

export default Component;
