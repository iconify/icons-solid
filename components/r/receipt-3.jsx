import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y5b5vx62r.css';
import '../../css/n/n0ex77ewa.css';
import '../../css/d/d04i4bb4i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y5b5vx62r"/><path class="n0ex77ewa"/><path class="d04i4bb4i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:receipt-3"} {...others} />);
}

export default Component;
