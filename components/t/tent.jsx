import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fdth7rb7v.css';
import '../../css/p/pycjkwb9q.css';
import '../../css/z/zyob6jknx.css';
import '../../css/k/k30f9wz4a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fdth7rb7v"/><path class="pycjkwb9q"/><path class="zyob6jknx"/><path class="k30f9wz4a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:tent"} {...others} />);
}

export default Component;
