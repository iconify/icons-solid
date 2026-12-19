import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o-wij4pyx.css';
import '../../css/e/eonupub7l.css';
import '../../css/m/mlb7lr0ml.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o-wij4pyx"/><path class="eonupub7l"/><path class="mlb7lr0ml"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-money-broken"} {...others} />);
}

export default Component;
