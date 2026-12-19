import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y_k7e1q6i.css';
import '../../css/y/y2crqebri.css';
import '../../css/s/sjgexdv-z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y_k7e1q6i"/><circle class="y2crqebri"/><path class="sjgexdv-z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:bag-clock"} {...others} />);
}

export default Component;
