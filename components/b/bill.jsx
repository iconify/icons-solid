import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eonupub7l.css';
import '../../css/m/mlb7lr0ml.css';
import '../../css/s/sul8xtbfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="eonupub7l"/><path class="mlb7lr0ml"/><path class="sul8xtbfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bill"} {...others} />);
}

export default Component;
