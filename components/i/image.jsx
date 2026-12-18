import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kvrfq7lir.css';
import '../../css/i/i2z-kkbdz.css';
import '../../css/m/m4erqkbtd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kvrfq7lir"/><path class="i2z-kkbdz"/><path class="m4erqkbtd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:image"} {...others} />);
}

export default Component;
