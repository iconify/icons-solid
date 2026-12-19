import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y_k7e1q6i.css';
import '../../css/o/olppogb6q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y_k7e1q6i"/><path class="olppogb6q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:bag-percent"} {...others} />);
}

export default Component;
